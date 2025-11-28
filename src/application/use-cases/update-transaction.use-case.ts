import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Transaction, Currency } from '@domain/entities/transaction.entity';
import { ITransactionRepository } from '@domain/repositories/transaction.repository';
import { IExchangeRateProvider } from '@domain/services/exchange-rate.service';
import { UpdateTransactionDto } from '../dto/update-transaction.dto';

@Injectable()
export class UpdateTransactionUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
    @Inject('IExchangeRateProvider')
    private readonly exchangeRateProvider: IExchangeRateProvider,
  ) {}

  async execute(id: string, dto: UpdateTransactionDto): Promise<Transaction> {
    const existingTransaction = await this.transactionRepository.findById(id);

    if (!existingTransaction) {
      throw new NotFoundException(`Transaction with ID ${id} not found`);
    }

    let amountInUSD = existingTransaction.amountInUSD;
    const currency = dto.currency ?? existingTransaction.currency;
    const amount = dto.amount ?? existingTransaction.amount;

    if (dto.amount || dto.currency) {
      if (currency === Currency.USD) {
        amountInUSD = amount;
      } else {
        amountInUSD = await this.exchangeRateProvider.convertToUSD(
          amount,
          currency,
        );
      }
    }

    const updatedTransaction = existingTransaction.update(
      dto.type,
      dto.category,
      dto.amount,
      dto.currency,
      amountInUSD,
      dto.date ? new Date(dto.date) : undefined,
      dto.description,
    );

    return await this.transactionRepository.save(updatedTransaction);
  }
}

