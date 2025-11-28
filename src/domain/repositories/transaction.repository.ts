import { Transaction } from '../entities/transaction.entity';

export interface ITransactionRepository {
  save(transaction: Transaction): Promise<Transaction>;
  findById(id: string): Promise<Transaction | null>;
  findAll(): Promise<Transaction[]>;
  findByMonthAndYear(month: number, year: number): Promise<Transaction[]>;
  findByCategoryAndMonthAndYear(
    category: string,
    month: number,
    year: number,
  ): Promise<Transaction[]>;
  delete(id: string): Promise<void>;
}

