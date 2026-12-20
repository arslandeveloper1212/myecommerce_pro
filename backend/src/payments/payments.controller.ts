import { BadRequestException, Body, Controller, Get, Headers, HttpCode, Param, Post, Req } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import Stripe from 'stripe';
import { StripeService } from '../stripe/stripe.service';
import { CreateCheckoutSessionDto } from './dto/create-checkout-session.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly stripeService: StripeService,
    private readonly config: ConfigService,
  ) {}

  @Post('create-checkout-session')
  createCheckoutSession(@Body() dto: CreateCheckoutSessionDto) {
    return this.paymentsService.createCheckoutSession(dto);
  }

  @Get('session/:id')
  retrieveSession(@Param('id') id: string) {
    return this.paymentsService.retrieveSession(id);
  }

  @Post('webhook')
  @HttpCode(200)
  handleWebhook(
    @Req() request: Request,
    @Headers('stripe-signature') signature?: string,
  ) {
    if (!signature) throw new BadRequestException('Missing Stripe signature');
    const secret = this.config.get<string>('stripe.webhookSecret') ?? '';
    const event = this.stripeService.constructWebhookEvent(
      request.body as Buffer,
      signature,
      secret,
    ) as Stripe.Event;
    return this.paymentsService.handleWebhookEvent(event);
  }
}
