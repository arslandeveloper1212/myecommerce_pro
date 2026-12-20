import { Global, Module } from '@nestjs/common';
import { stripeProvider } from './stripe.provider';
import { StripeService } from './stripe.service';

@Global()
@Module({
  providers: [stripeProvider, StripeService],
  exports: [StripeService],
})
export class StripeModule {}
