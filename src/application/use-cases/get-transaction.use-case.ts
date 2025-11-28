import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Transaction } from '@domain/entities/transaction.entity';
import { ITransactionRepository } from '@domain/repositories/transaction.repository';

@Injectable()
export class GetTransactionUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
  ) {}

  async execute(id: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findById(id);

    if (!transaction) {
      throw new NotFoundException(`Transaction with ID ${id} not found`);
    }

    return transaction;
  }
}

