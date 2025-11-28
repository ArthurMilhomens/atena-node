import { ApiProperty } from '@nestjs/swagger';

export class CategoryBudgetStatusDto {
  @ApiProperty()
  category: string;

  @ApiProperty()
  budgetAmount: number;

  @ApiProperty()
  spentAmount: number;

  @ApiProperty()
  remainingAmount: number;

  @ApiProperty()
  isExceeded: boolean;
}

export class MonthlySummaryResponseDto {
  @ApiProperty()
  month: number;

  @ApiProperty()
  year: number;

  @ApiProperty()
  totalIncome: number;

  @ApiProperty()
  totalExpenses: number;

  @ApiProperty()
  balance: number;

  @ApiProperty({ type: [CategoryBudgetStatusDto] })
  categoryBudgets: CategoryBudgetStatusDto[];
}

