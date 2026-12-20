import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { CartService } from '../cart/cart.service';
import { OrdersService } from '../orders/orders.service';
import { ProductsService } from '../products/products.service';
import { StripeService } from '../stripe/stripe.service';
import { CreateCheckoutSessionDto } from './dto/create-checkout-session.dto';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly config: ConfigService,
    private readonly productsService: ProductsService,
    private readonly stripeService: StripeService,
    private readonly ordersService: OrdersService,
    private readonly cartService: CartService,
  ) {}

  async createCheckoutSession(dto: CreateCheckoutSessionDto) {
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
    for (const item of dto.items) {
      const product = await this.productsService.findById(item.productId);
      if (item.quantity > product.stock) {
        throw new BadRequestException(`Only ${product.stock} units of ${product.title} are available`);
      }
      lineItems.push({
        quantity: item.quantity,
        price_data: {
          currency: this.config.get<string>('stripe.currency') ?? 'usd',
          unit_amount: Math.round(product.price * 100),
          product_data: {
            name: product.title,
            description: product.description,
            images: [this.absoluteImageUrl(product.image)],
          },
        },
      });
    }

    const frontendUrl = this.config.get<string>('frontendUrl') ?? 'http://localhost:3001';
    return this.stripeService.createCheckoutSession({
      mode: 'payment',
      payment_method_types: ['card'],
      customer_email: dto.customerEmail,
      line_items: lineItems,
      success_url: `${frontendUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${frontendUrl}/checkout?cancelled=true`,
      metadata: {
        customerName: dto.customerName,
        address: dto.address,
        city: dto.city,
        postal: dto.postal,
        items: JSON.stringify(dto.items),
      },
    });
  }

  async retrieveSession(sessionId: string) {
    const session = await this.stripeService.retrieveCheckoutSession(sessionId);
    return {
      id: session.id,
      status: session.status,
      paymentStatus: session.payment_status,
      customerEmail: session.customer_details?.email,
      amountTotal: session.amount_total,
      currency: session.currency,
    };
  }

  async handleWebhookEvent(event: Stripe.Event): Promise<void> {
    if (event.type !== 'checkout.session.completed') return;
    const session = event.data.object as Stripe.Checkout.Session;
    if (!session.metadata?.items) return;
    const items = JSON.parse(session.metadata.items) as Array<{ productId: string; quantity: number }>;
    await this.ordersService.createFromPayment({
      customerName: session.metadata.customerName,
      customerEmail: session.customer_details?.email ?? session.customer_email ?? '',
      address: session.metadata.address,
      city: session.metadata.city,
      postal: session.metadata.postal,
      items,
      paymentMethod: 'stripe',
      paymentStatus: 'paid',
      stripeSessionId: session.id,
    });
  }

  private absoluteImageUrl(image: string): string {
    if (/^https?:\/\//i.test(image)) return image;
    const frontendUrl = this.config.get<string>('frontendUrl') ?? 'http://localhost:3001';
    return new URL(image.startsWith('/') ? image : `/${image}`, frontendUrl).toString();
  }
}
