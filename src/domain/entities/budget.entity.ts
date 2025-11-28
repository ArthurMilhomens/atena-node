import { Category, Currency } from './transaction.entity';

export { Category, Currency } from './transaction.entity';

export class Budget {
  constructor(
    public readonly id: string,
    public readonly category: Category,
    public readonly amount: number,
    public readonly currency: Currency,
    public readonly month: number,
    public readonly year: number,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
  ) {}

  static create(
    id: string,
    category: Category,
    amount: number,
    currency: Currency,
    month: number,
    year: number,
  ): Budget {
    const now = new Date();
    return new Budget(
      id,
      category,
      amount,
      currency,
      month,
      year,
      now,
      now,
    );
  }

  update(
    amount?: number,
    currency?: Currency,
    month?: number,
    year?: number,
  ): Budget {
    return new Budget(
      this.id,
      this.category,
      amount ?? this.amount,
      currency ?? this.currency,
      month ?? this.month,
      year ?? this.year,
      this.createdAt,
      new Date(),
    );
  }
}

