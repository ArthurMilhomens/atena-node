import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { IExchangeRateProvider } from '@domain/services/exchange-rate.service';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class ExchangeRateProvider implements IExchangeRateProvider {
  private readonly logger = new Logger(ExchangeRateProvider.name);
  private readonly httpClient: AxiosInstance;
  private readonly baseUrl = 'https://api.exchangerate-api.com/v4';

  constructor() {
    this.httpClient = axios.create({
      baseURL: this.baseUrl,
      timeout: 10000,
    });
  }

  async convertToUSD(amount: number, fromCurrency: string): Promise<number> {
    if (fromCurrency === 'USD') {
      return amount;
    }

    try {
      // Use exchangerate-api.com which is free and doesn't require API key
      // Endpoint: /latest/{baseCurrency}
      const response = await this.httpClient.get(`/latest/${fromCurrency}`);

      this.logger.debug(`Exchange rate API response: ${JSON.stringify(response.data)}`);

      // Check if response is valid
      if (!response.data || !response.data.rates) {
        throw new HttpException(
          `Invalid response from exchange rate API`,
          HttpStatus.SERVICE_UNAVAILABLE,
        );
      }

      // Get the USD rate
      const rates = response.data.rates;
      if (!rates.USD) {
        throw new HttpException(
          `Exchange rate not found for ${fromCurrency} to USD`,
          HttpStatus.SERVICE_UNAVAILABLE,
        );
      }

      // Rate is how much USD equals 1 fromCurrency
      const rate = rates.USD;
      const convertedAmount = amount * rate;

      this.logger.debug(
        `Converted ${amount} ${fromCurrency} to ${convertedAmount} USD (rate: ${rate})`,
      );

      return convertedAmount;
    } catch (error: any) {
      this.logger.error(
        `Failed to convert ${amount} ${fromCurrency} to USD: ${error?.message || 'Unknown error'}`,
      );
      this.logger.error(`Error details: ${JSON.stringify(error?.response?.data || error)}`);

      if (error instanceof HttpException) {
        throw error;
      }

      // If it's an axios error, try to extract more info
      if (error.response) {
        throw new HttpException(
          `Exchange rate service error: ${error.response.data?.error?.info || error.message}`,
          HttpStatus.SERVICE_UNAVAILABLE,
        );
      }

      throw new HttpException(
        `Exchange rate service unavailable. Please try again later.`,
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}

