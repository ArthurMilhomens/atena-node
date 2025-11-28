import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { MonthlySummaryResponseDto } from '@application/dto/monthly-summary-response.dto';
import { GetMonthlySummaryUseCase } from '@application/use-cases/get-monthly-summary.use-case';

@ApiTags('summary')
@Controller('api/summary')
export class SummaryController {
  constructor(
    private readonly getMonthlySummaryUseCase: GetMonthlySummaryUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get monthly summary' })
  @ApiQuery({ name: 'month', required: true, type: Number, description: 'Month (1-12)' })
  @ApiQuery({ name: 'year', required: true, type: Number, description: 'Year' })
  @ApiResponse({ status: 200, type: MonthlySummaryResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  async getMonthlySummary(
    @Query('month') month: string,
    @Query('year') year: string,
  ): Promise<MonthlySummaryResponseDto> {
    const monthNum = parseInt(month, 10);
    const yearNum = parseInt(year, 10);

    if (isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
      throw new BadRequestException('Month must be between 1 and 12');
    }

    if (isNaN(yearNum)) {
      throw new BadRequestException('Year must be a valid number');
    }

    return await this.getMonthlySummaryUseCase.execute(monthNum, yearNum);
  }
}

