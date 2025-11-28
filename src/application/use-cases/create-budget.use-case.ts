import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Budget } from '@domain/entities/budget.entity';
import { Category, Currency } from '@domain/entities/transaction.entity';
import { IBudgetRepository } from '@domain/repositories/budget.repository';
import { CreateBudgetDto } from '../dto/create-budget.dto';

@Injectable()
export class CreateBudgetUseCase {
  constructor(
    @Inject('IBudgetRepository')
    private readonly budgetRepository: IBudgetRepository,
  ) {}

  async execute(dto: CreateBudgetDto): Promise<Budget> {
    const budget = Budget.create(
      uuidv4(),
      dto.category,
      dto.amount,
      dto.currency,
      dto.month,
      dto.year,
    );

    return await this.budgetRepository.save(budget);
  }
}

