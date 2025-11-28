import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Budget } from '@domain/entities/budget.entity';
import { IBudgetRepository } from '@domain/repositories/budget.repository';
import { BudgetOrmEntity } from '../entities/budget.orm-entity';

@Injectable()
export class BudgetRepository implements IBudgetRepository {
  constructor(
    @InjectRepository(BudgetOrmEntity)
    private readonly ormRepository: Repository<BudgetOrmEntity>,
  ) {}

  async save(budget: Budget): Promise<Budget> {
    const entity = BudgetOrmEntity.fromDomain(budget);
    const saved = await this.ormRepository.save(entity);
    return BudgetOrmEntity.toDomain(saved);
  }

  async findById(id: string): Promise<Budget | null> {
    const entity = await this.ormRepository.findOne({ where: { id } });
    return entity ? BudgetOrmEntity.toDomain(entity) : null;
  }

  async findAll(month?: number, year?: number): Promise<Budget[]> {
    const where: any = {};
    if (month !== undefined) {
      where.month = month;
    }
    if (year !== undefined) {
      where.year = year;
    }

    const entities = await this.ormRepository.find({
      where,
      order: { year: 'DESC', month: 'DESC' },
    });

    return entities.map(BudgetOrmEntity.toDomain);
  }

  async findByCategoryAndMonthAndYear(
    category: string,
    month: number,
    year: number,
  ): Promise<Budget | null> {
    const entity = await this.ormRepository.findOne({
      where: {
        category: category as any,
        month,
        year,
      },
    });

    return entity ? BudgetOrmEntity.toDomain(entity) : null;
  }

  async delete(id: string): Promise<void> {
    await this.ormRepository.delete(id);
  }
}

