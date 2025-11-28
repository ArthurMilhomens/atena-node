import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Budget } from '@domain/entities/budget.entity';
import { IBudgetRepository } from '@domain/repositories/budget.repository';

@Injectable()
export class GetBudgetUseCase {
  constructor(
    @Inject('IBudgetRepository')
    private readonly budgetRepository: IBudgetRepository,
  ) {}

  async execute(id: string): Promise<Budget> {
    const budget = await this.budgetRepository.findById(id);

    if (!budget) {
      throw new NotFoundException(`Budget with ID ${id} not found`);
    }

    return budget;
  }
}

