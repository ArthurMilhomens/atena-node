import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateTransactionDto } from '@application/dto/create-transaction.dto';
import { UpdateTransactionDto } from '@application/dto/update-transaction.dto';
import { TransactionResponseDto } from '@application/dto/transaction-response.dto';
import { CreateTransactionUseCase } from '@application/use-cases/create-transaction.use-case';
import { UpdateTransactionUseCase } from '@application/use-cases/update-transaction.use-case';
import { GetTransactionUseCase } from '@application/use-cases/get-transaction.use-case';
import { ListTransactionsUseCase } from '@application/use-cases/list-transactions.use-case';
import { DeleteTransactionUseCase } from '@application/use-cases/delete-transaction.use-case';

@ApiTags('transactions')
@Controller('api/transactions')
export class TransactionsController {
  constructor(
    private readonly createTransactionUseCase: CreateTransactionUseCase,
    private readonly updateTransactionUseCase: UpdateTransactionUseCase,
    private readonly getTransactionUseCase: GetTransactionUseCase,
    private readonly listTransactionsUseCase: ListTransactionsUseCase,
    private readonly deleteTransactionUseCase: DeleteTransactionUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new transaction' })
  @ApiResponse({ status: 201, type: TransactionResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  async create(@Body() dto: CreateTransactionDto): Promise<TransactionResponseDto> {
    const transaction = await this.createTransactionUseCase.execute(dto);
    return this.toResponseDto(transaction);
  }

  @Get()
  @ApiOperation({ summary: 'Get all transactions' })
  @ApiResponse({ status: 200, type: [TransactionResponseDto] })
  async findAll(): Promise<TransactionResponseDto[]> {
    const transactions = await this.listTransactionsUseCase.execute();
    return transactions.map((t) => this.toResponseDto(t));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a transaction by ID' })
  @ApiResponse({ status: 200, type: TransactionResponseDto })
  @ApiResponse({ status: 404, description: 'Transaction not found' })
  async findOne(@Param('id') id: string): Promise<TransactionResponseDto> {
    const transaction = await this.getTransactionUseCase.execute(id);
    return this.toResponseDto(transaction);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a transaction' })
  @ApiResponse({ status: 200, type: TransactionResponseDto })
  @ApiResponse({ status: 404, description: 'Transaction not found' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateTransactionDto,
  ): Promise<TransactionResponseDto> {
    const transaction = await this.updateTransactionUseCase.execute(id, dto);
    return this.toResponseDto(transaction);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a transaction' })
  @ApiResponse({ status: 204, description: 'Transaction deleted' })
  @ApiResponse({ status: 404, description: 'Transaction not found' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.deleteTransactionUseCase.execute(id);
  }

  private toResponseDto(transaction: any): TransactionResponseDto {
    return {
      id: transaction.id,
      type: transaction.type,
      category: transaction.category,
      amount: transaction.amount,
      currency: transaction.currency,
      amountInUSD: transaction.amountInUSD,
      date: transaction.date.toISOString().split('T')[0],
      description: transaction.description,
      createdAt: transaction.createdAt.toISOString(),
      updatedAt: transaction.updatedAt.toISOString(),
    };
  }
}

