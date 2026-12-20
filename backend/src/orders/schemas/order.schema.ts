import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

@Schema({ _id: false })
export class OrderItem {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  productId!: Types.ObjectId;

  @Prop({ required: true })
  title!: string;

  @Prop({ required: true, min: 0 })
  price!: number;

  @Prop({ required: true, min: 1 })
  quantity!: number;

  @Prop({ default: '' })
  image!: string;
}

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: 'User', default: null })
  userId!: Types.ObjectId | null;

  @Prop({ required: true })
  customerName!: string;

  @Prop({ required: true })
  customerEmail!: string;

  @Prop({ required: true })
  address!: string;

  @Prop({ required: true })
  city!: string;

  @Prop({ required: true })
  postal!: string;

  @Prop({ type: [OrderItem], required: true })
  items!: OrderItem[];

  @Prop({ required: true, min: 0 })
  subtotal!: number;

  @Prop({ required: true, min: 0 })
  tax!: number;

  @Prop({ required: true, min: 0 })
  total!: number;

  @Prop({ default: 'pending', enum: ['pending', 'paid', 'failed', 'cancelled'] })
  paymentStatus!: 'pending' | 'paid' | 'failed' | 'cancelled';

  @Prop({ required: true, enum: ['stripe', 'cash_on_delivery'] })
  paymentMethod!: 'stripe' | 'cash_on_delivery';

  @Prop({ default: 'processing', enum: ['processing', 'shipped', 'delivered'] })
  fulfillmentStatus!: 'processing' | 'shipped' | 'delivered';

  @Prop({ unique: true, sparse: true })
  stripeSessionId?: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
