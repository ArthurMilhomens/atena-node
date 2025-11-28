import { Budget } from '../entities/budget.entity';

export interface IBudgetRepository {
  save(budget: Budget): Promise<Budget>;
  findById(id: string): Promise<Budget | null>;
  findAll(month?: number, year?: number): Promise<Budget[]>;
  findByCategoryAndMonthAndYear(
    category: string,
    month: number,
    year: number,
  ): Promise<Budget | null>;
  delete(id: string): Promise<void>;
}

