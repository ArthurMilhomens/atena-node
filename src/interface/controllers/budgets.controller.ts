import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CreateBudgetDto } from '@application/dto/create-budget.dto';
import { UpdateBudgetDto } from '@application/dto/update-budget.dto';
import { BudgetResponseDto } from '@application/dto/budget-response.dto';
import { CreateBudgetUseCase } from '@application/use-cases/create-budget.use-case';
import { UpdateBudgetUseCase } from '@application/use-cases/update-budget.use-case';
import { GetBudgetUseCase } from '@application/use-cases/get-budget.use-case';
import { ListBudgetsUseCase } from '@application/use-cases/list-budgets.use-case';
import { DeleteBudgetUseCase } from '@application/use-cases/delete-budget.use-case';

@ApiTags('budgets')
@Controller('api/budgets')
export class BudgetsController {
  constructor(
    private readonly createBudgetUseCase: CreateBudgetUseCase,
    private readonly updateBudgetUseCase: UpdateBudgetUseCase,
    private readonly getBudgetUseCase: GetBudgetUseCase,
    private readonly listBudgetsUseCase: ListBudgetsUseCase,
    private readonly deleteBudgetUseCase: DeleteBudgetUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new budget' })
  @ApiResponse({ status: 201, type: BudgetResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  async create(@Body() dto: CreateBudgetDto): Promise<BudgetResponseDto> {
    const budget = await this.createBudgetUseCase.execute(dto);
    return this.toResponseDto(budget);
  }

  @Get()
  @ApiOperation({ summary: 'Get all budgets' })
  @ApiQuery({ name: 'month', required: false, type: Number })
  @ApiQuery({ name: 'year', required: false, type: Number })
  @ApiResponse({ status: 200, type: [BudgetResponseDto] })
  async findAll(
    @Query('month') month?: string,
    @Query('year') year?: string,
  ): Promise<BudgetResponseDto[]> {
    const monthNum = month ? parseInt(month, 10) : undefined;
    const yearNum = year ? parseInt(year, 10) : undefined;
    const budgets = await this.listBudgetsUseCase.execute(monthNum, yearNum);
    return budgets.map((b) => this.toResponseDto(b));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a budget by ID' })
  @ApiResponse({ status: 200, type: BudgetResponseDto })
  @ApiResponse({ status: 404, description: 'Budget not found' })
  async findOne(@Param('id') id: string): Promise<BudgetResponseDto> {
    const budget = await this.getBudgetUseCase.execute(id);
    return this.toResponseDto(budget);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a budget' })
  @ApiResponse({ status: 200, type: BudgetResponseDto })
  @ApiResponse({ status: 404, description: 'Budget not found' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateBudgetDto,
  ): Promise<BudgetResponseDto> {
    const budget = await this.updateBudgetUseCase.execute(id, dto);
    return this.toResponseDto(budget);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a budget' })
  @ApiResponse({ status: 204, description: 'Budget deleted' })
  @ApiResponse({ status: 404, description: 'Budget not found' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.deleteBudgetUseCase.execute(id);
  }

  private toResponseDto(budget: any): BudgetResponseDto {
    return {
      id: budget.id,
      category: budget.category,
      amount: budget.amount,
      currency: budget.currency,
      month: budget.month,
      year: budget.year,
      createdAt: budget.createdAt.toISOString(),
      updatedAt: budget.updatedAt.toISOString(),
    };
  }
}

