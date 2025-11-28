import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Transaction, TransactionType, Category, Currency } from '@domain/entities/transaction.entity';
import { ITransactionRepository } from '@domain/repositories/transaction.repository';
import { IExchangeRateProvider } from '@domain/services/exchange-rate.service';
import { CreateTransactionDto } from '../dto/create-transaction.dto';

@Injectable()
export class CreateTransactionUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
    @Inject('IExchangeRateProvider')
    private readonly exchangeRateProvider: IExchangeRateProvider,
  ) {}

  async execute(dto: CreateTransactionDto): Promise<Transaction> {
    let amountInUSD = dto.amount;

    if (dto.currency !== Currency.USD) {
      amountInUSD = await this.exchangeRateProvider.convertToUSD(
        dto.amount,
        dto.currency,
      );
    }

    const transaction = Transaction.create(
      uuidv4(),
      dto.type,
      dto.category,
      dto.amount,
      dto.currency,
      amountInUSD,
      new Date(dto.date),
      dto.description,
    );

    return await this.transactionRepository.save(transaction);
  }
}

