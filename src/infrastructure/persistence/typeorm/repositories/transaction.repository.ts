import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Transaction } from '@domain/entities/transaction.entity';
import { ITransactionRepository } from '@domain/repositories/transaction.repository';
import { TransactionOrmEntity } from '../entities/transaction.orm-entity';

@Injectable()
export class TransactionRepository implements ITransactionRepository {
  constructor(
    @InjectRepository(TransactionOrmEntity)
    private readonly ormRepository: Repository<TransactionOrmEntity>,
  ) {}

  async save(transaction: Transaction): Promise<Transaction> {
    const entity = TransactionOrmEntity.fromDomain(transaction);
    const saved = await this.ormRepository.save(entity);
    return TransactionOrmEntity.toDomain(saved);
  }

  async findById(id: string): Promise<Transaction | null> {
    const entity = await this.ormRepository.findOne({ where: { id } });
    return entity ? TransactionOrmEntity.toDomain(entity) : null;
  }

  async findAll(): Promise<Transaction[]> {
    const entities = await this.ormRepository.find({
      order: { date: 'DESC', createdAt: 'DESC' },
    });
    return entities.map(TransactionOrmEntity.toDomain);
  }

  async findByMonthAndYear(month: number, year: number): Promise<Transaction[]> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);

    const entities = await this.ormRepository.find({
      where: {
        date: Between(startDate, endDate),
      },
      order: { date: 'DESC' },
    });

    return entities.map(TransactionOrmEntity.toDomain);
  }

  async findByCategoryAndMonthAndYear(
    category: string,
    month: number,
    year: number,
  ): Promise<Transaction[]> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);

    const entities = await this.ormRepository.find({
      where: {
        category: category as any,
        date: Between(startDate, endDate),
      },
      order: { date: 'DESC' },
    });

    return entities.map(TransactionOrmEntity.toDomain);
  }

  async delete(id: string): Promise<void> {
    await this.ormRepository.delete(id);
  }
}

