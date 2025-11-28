export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export enum Category {
  FOOD = 'food',
  SALARY = 'salary',
  ENTERTAINMENT = 'entertainment',
  TRANSPORT = 'transport',
  HOUSING = 'housing',
  HEALTH = 'health',
  EDUCATION = 'education',
  SHOPPING = 'shopping',
  OTHER = 'other',
}

export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  BRL = 'BRL',
  GBP = 'GBP',
  JPY = 'JPY',
}

export class Transaction {
  constructor(
    public readonly id: string,
    public readonly type: TransactionType,
    public readonly category: Category,
    public readonly amount: number,
    public readonly currency: Currency,
    public readonly amountInUSD: number,
    public readonly date: Date,
    public readonly description?: string,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
  ) {}

  static create(
    id: string,
    type: TransactionType,
    category: Category,
    amount: number,
    currency: Currency,
    amountInUSD: number,
    date: Date,
    description?: string,
  ): Transaction {
    const now = new Date();
    return new Transaction(
      id,
      type,
      category,
      amount,
      currency,
      amountInUSD,
      date,
      description,
      now,
      now,
    );
  }

  update(
    type?: TransactionType,
    category?: Category,
    amount?: number,
    currency?: Currency,
    amountInUSD?: number,
    date?: Date,
    description?: string,
  ): Transaction {
    return new Transaction(
      this.id,
      type ?? this.type,
      category ?? this.category,
      amount ?? this.amount,
      currency ?? this.currency,
      amountInUSD ?? this.amountInUSD,
      date ?? this.date,
      description ?? this.description,
      this.createdAt,
      new Date(),
    );
  }
}

