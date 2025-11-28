import { Injectable, Inject } from '@nestjs/common';
import { Transaction, TransactionType, Currency } from '@domain/entities/transaction.entity';
import { ITransactionRepository } from '@domain/repositories/transaction.repository';
import { IBudgetRepository } from '@domain/repositories/budget.repository';
import { IExchangeRateProvider } from '@domain/services/exchange-rate.service';
import {
  MonthlySummaryResponseDto,
  CategoryBudgetStatusDto,
} from '../dto/monthly-summary-response.dto';

@Injectable()
export class GetMonthlySummaryUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
    @Inject('IBudgetRepository')
    private readonly budgetRepository: IBudgetRepository,
    @Inject('IExchangeRateProvider')
    private readonly exchangeRateProvider: IExchangeRateProvider,
  ) {}

  async execute(month: number, year: number): Promise<MonthlySummaryResponseDto> {
    const transactions = await this.transactionRepository.findByMonthAndYear(
      month,
      year,
    );

    const totalIncome = transactions
      .filter((t) => t.type === TransactionType.INCOME)
      .reduce((sum, t) => sum + t.amountInUSD, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === TransactionType.EXPENSE)
      .reduce((sum, t) => sum + t.amountInUSD, 0);

    const balance = totalIncome - totalExpenses;

    const budgets = await this.budgetRepository.findAll(month, year);
    const categoryBudgets: CategoryBudgetStatusDto[] = [];

    for (const budget of budgets) {
      const categoryTransactions = await this.transactionRepository.findByCategoryAndMonthAndYear(
        budget.category,
        month,
        year,
      );

      const expenses = categoryTransactions.filter(
        (t) => t.type === TransactionType.EXPENSE,
      );

      let spentAmount = 0;
      for (const expense of expenses) {
        if (expense.currency === budget.currency) {
          spentAmount += expense.amount;
        } else {
          const expenseInUSD = expense.amountInUSD;
          const budgetInUSD = budget.currency === Currency.USD
            ? budget.amount
            : await this.exchangeRateProvider.convertToUSD(
                budget.amount,
                budget.currency,
              );
          spentAmount += (expenseInUSD / budgetInUSD) * budget.amount;
        }
      }

      const remainingAmount = budget.amount - spentAmount;
      const isExceeded = remainingAmount < 0;

      categoryBudgets.push({
        category: budget.category,
        budgetAmount: budget.amount,
        spentAmount,
        remainingAmount,
        isExceeded,
      });
    }

    return {
      month,
      year,
      totalIncome,
      totalExpenses,
      balance,
      categoryBudgets,
    };
  }
}

