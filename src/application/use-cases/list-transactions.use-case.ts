import { Injectable, Inject } from '@nestjs/common';
import { Transaction } from '@domain/entities/transaction.entity';
import { ITransactionRepository } from '@domain/repositories/transaction.repository';

@Injectable()
export class ListTransactionsUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
  ) {}

  async execute(): Promise<Transaction[]> {
    return await this.transactionRepository.findAll();
  }
}

