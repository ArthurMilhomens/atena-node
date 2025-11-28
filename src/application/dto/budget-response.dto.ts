import { ApiProperty } from '@nestjs/swagger';
import { Category, Currency } from '@domain/entities/transaction.entity';

export class BudgetResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty({ enum: Category })
  category: Category;

  @ApiProperty()
  amount: number;

  @ApiProperty({ enum: Currency })
  currency: Currency;

  @ApiProperty()
  month: number;

  @ApiProperty()
  year: number;

  @ApiProperty()
  createdAt: string;

  @ApiProperty()
  updatedAt: string;
}

