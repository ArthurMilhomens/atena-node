import { Module } from '@nestjs/common';
import { TransactionsController } from './controllers/transactions.controller';
import { BudgetsController } from './controllers/budgets.controller';
import { SummaryController } from './controllers/summary.controller';
import { CreateTransactionUseCase } from '@application/use-cases/create-transaction.use-case';
import { UpdateTransactionUseCase } from '@application/use-cases/update-transaction.use-case';
import { GetTransactionUseCase } from '@application/use-cases/get-transaction.use-case';
import { ListTransactionsUseCase } from '@application/use-cases/list-transactions.use-case';
import { DeleteTransactionUseCase } from '@application/use-cases/delete-transaction.use-case';
import { CreateBudgetUseCase } from '@application/use-cases/create-budget.use-case';
import { UpdateBudgetUseCase } from '@application/use-cases/update-budget.use-case';
import { GetBudgetUseCase } from '@application/use-cases/get-budget.use-case';
import { ListBudgetsUseCase } from '@application/use-cases/list-budgets.use-case';
import { DeleteBudgetUseCase } from '@application/use-cases/delete-budget.use-case';
import { GetMonthlySummaryUseCase } from '@application/use-cases/get-monthly-summary.use-case';
import { TypeOrmDatabaseModule } from '@infrastructure/persistence/typeorm/typeorm.module';
import { ExternalModule } from '@infrastructure/external/external.module';

@Module({
  imports: [TypeOrmDatabaseModule, ExternalModule],
  controllers: [TransactionsController, BudgetsController, SummaryController],
  providers: [
    CreateTransactionUseCase,
    UpdateTransactionUseCase,
    GetTransactionUseCase,
    ListTransactionsUseCase,
    DeleteTransactionUseCase,
    CreateBudgetUseCase,
    UpdateBudgetUseCase,
    GetBudgetUseCase,
    ListBudgetsUseCase,
    DeleteBudgetUseCase,
    GetMonthlySummaryUseCase,
  ],
})
export class InterfaceModule {}

