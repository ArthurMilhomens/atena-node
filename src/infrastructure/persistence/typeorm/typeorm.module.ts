import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TransactionOrmEntity } from './entities/transaction.orm-entity';
import { BudgetOrmEntity } from './entities/budget.orm-entity';
import { TransactionRepository } from './repositories/transaction.repository';
import { BudgetRepository } from './repositories/budget.repository';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USERNAME', 'postgres'),
        password: configService.get('DB_PASSWORD', 'postgres'),
        database: configService.get('DB_NAME', 'finance_tracker'),
        entities: [TransactionOrmEntity, BudgetOrmEntity],
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([TransactionOrmEntity, BudgetOrmEntity]),
  ],
  providers: [
    {
      provide: 'ITransactionRepository',
      useClass: TransactionRepository,
    },
    {
      provide: 'IBudgetRepository',
      useClass: BudgetRepository,
    },
  ],
  exports: ['ITransactionRepository', 'IBudgetRepository'],
})
export class TypeOrmDatabaseModule {}

