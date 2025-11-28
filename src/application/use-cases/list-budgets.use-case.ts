import { Injectable, Inject } from '@nestjs/common';
import { Budget } from '@domain/entities/budget.entity';
import { IBudgetRepository } from '@domain/repositories/budget.repository';

@Injectable()
export class ListBudgetsUseCase {
  constructor(
    @Inject('IBudgetRepository')
    private readonly budgetRepository: IBudgetRepository,
  ) {}

  async execute(month?: number, year?: number): Promise<Budget[]> {
    return await this.budgetRepository.findAll(month, year);
  }
}

