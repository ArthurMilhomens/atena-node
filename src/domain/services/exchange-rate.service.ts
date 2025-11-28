export interface IExchangeRateProvider {
  convertToUSD(amount: number, fromCurrency: string): Promise<number>;
}

