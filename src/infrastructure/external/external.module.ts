import { Module } from '@nestjs/common';
import { ExchangeRateProvider } from './exchange-rate.provider';

@Module({
  providers: [
    {
      provide: 'IExchangeRateProvider',
      useClass: ExchangeRateProvider,
    },
  ],
  exports: ['IExchangeRateProvider'],
})
export class ExternalModule {}

