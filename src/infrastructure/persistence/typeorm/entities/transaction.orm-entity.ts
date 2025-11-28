import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Transaction, TransactionType, Category, Currency } from '@domain/entities/transaction.entity';

@Entity('transactions')
export class TransactionOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: TransactionType })
  type: TransactionType;

  @Column({ type: 'enum', enum: Category })
  category: Category;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'enum', enum: Currency })
  currency: Currency;

  @Column('decimal', { precision: 10, scale: 2 })
  amountInUSD: number;

  @Column('date')
  date: Date;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  static toDomain(entity: TransactionOrmEntity): Transaction {
    return new Transaction(
      entity.id,
      entity.type,
      entity.category,
      parseFloat(entity.amount.toString()),
      entity.currency,
      parseFloat(entity.amountInUSD.toString()),
      entity.date,
      entity.description,
      entity.createdAt,
      entity.updatedAt,
    );
  }

  static fromDomain(transaction: Transaction): TransactionOrmEntity {
    const entity = new TransactionOrmEntity();
    entity.id = transaction.id;
    entity.type = transaction.type;
    entity.category = transaction.category;
    entity.amount = transaction.amount;
    entity.currency = transaction.currency;
    entity.amountInUSD = transaction.amountInUSD;
    entity.date = transaction.date;
    entity.description = transaction.description;
    entity.createdAt = transaction.createdAt || new Date();
    entity.updatedAt = transaction.updatedAt || new Date();
    return entity;
  }
}

