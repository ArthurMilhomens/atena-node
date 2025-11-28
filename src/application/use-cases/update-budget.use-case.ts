import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Budget } from '@domain/entities/budget.entity';
import { IBudgetRepository } from '@domain/repositories/budget.repository';
import { UpdateBudgetDto } from '../dto/update-budget.dto';

@Injectable()
export class UpdateBudgetUseCase {
  constructor(
    @Inject('IBudgetRepository')
    private readonly budgetRepository: IBudgetRepository,
  ) {}

  async execute(id: string, dto: UpdateBudgetDto): Promise<Budget> {
    const existingBudget = await this.budgetRepository.findById(id);

    if (!existingBudget) {
      throw new NotFoundException(`Budget with ID ${id} not found`);
    }

    const updatedBudget = existingBudget.update(
      dto.amount,
      dto.currency,
      dto.month,
      dto.year,
    );

    return await this.budgetRepository.save(updatedBudget);
  }
}

