import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IBudgetRepository } from '@domain/repositories/budget.repository';

@Injectable()
export class DeleteBudgetUseCase {
  constructor(
    @Inject('IBudgetRepository')
    private readonly budgetRepository: IBudgetRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const budget = await this.budgetRepository.findById(id);

    if (!budget) {
      throw new NotFoundException(`Budget with ID ${id} not found`);
    }

    await this.budgetRepository.delete(id);
  }
}

