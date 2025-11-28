import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Budget } from '@domain/entities/budget.entity';
import { Category, Currency } from '@domain/entities/transaction.entity';

@Entity('budgets')
export class BudgetOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: Category })
  category: Category;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'enum', enum: Currency })
  currency: Currency;

  @Column('int')
  month: number;

  @Column('int')
  year: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  static toDomain(entity: BudgetOrmEntity): Budget {
    return new Budget(
      entity.id,
      entity.category,
      parseFloat(entity.amount.toString()),
      entity.currency,
      entity.month,
      entity.year,
      entity.createdAt,
      entity.updatedAt,
    );
  }

  static fromDomain(budget: Budget): BudgetOrmEntity {
    const entity = new BudgetOrmEntity();
    entity.id = budget.id;
    entity.category = budget.category;
    entity.amount = budget.amount;
    entity.currency = budget.currency;
    entity.month = budget.month;
    entity.year = budget.year;
    entity.createdAt = budget.createdAt || new Date();
    entity.updatedAt = budget.updatedAt || new Date();
    return entity;
  }
}

