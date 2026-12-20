import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ProductsService } from '../products/products.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order, OrderDocument } from './schemas/order.schema';

export interface PaymentOrderData {
  customerName: string;
  customerEmail: string;
  address: string;
  city: string;
  postal: string;
  items: Array<{ productId: string; quantity: number }>;
  paymentMethod: 'stripe' | 'cash_on_delivery';
  paymentStatus: 'pending' | 'paid';
  stripeSessionId?: string;
}

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<OrderDocument>,
    private readonly productsService: ProductsService,
  ) {}

  async create(dto: CreateOrderDto, userId?: string): Promise<OrderDocument> {
    return this.createOrder({
      ...dto,
      paymentMethod: 'cash_on_delivery',
      paymentStatus: 'pending',
      userId,
    });
  }

  async createFromPayment(data: PaymentOrderData, userId?: string): Promise<OrderDocument> {
    if (data.stripeSessionId) {
      const existing = await this.orderModel.findOne({ stripeSessionId: data.stripeSessionId }).exec();
      if (existing) return existing;
    }
    return this.createOrder({ ...data, userId });
  }

  async findByUser(userId: string): Promise<OrderDocument[]> {
    return this.orderModel.find({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 }).exec();
  }

  async findById(id: string, userId?: string): Promise<OrderDocument> {
    const filter = userId
      ? { _id: id, userId: new Types.ObjectId(userId) }
      : { _id: id };
    const order = await this.orderModel.findOne(filter).exec();
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  private async createOrder(data: PaymentOrderData & { userId?: string }): Promise<OrderDocument> {
    let subtotal = 0;
    const items = [];
    for (const item of data.items) {
      const product = await this.productsService.findById(item.productId);
      if (item.quantity > product.stock) {
        throw new BadRequestException(`Only ${product.stock} units of ${product.title} are available`);
      }
      subtotal += product.price * item.quantity;
      items.push({
        productId: product._id,
        title: product.title,
        price: product.price,
        quantity: item.quantity,
        image: product.image,
      });
    }
    const tax = Number((subtotal * 0.05).toFixed(2));
    const order = await this.orderModel.create({
      userId: data.userId ? new Types.ObjectId(data.userId) : null,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      address: data.address,
      city: data.city,
      postal: data.postal,
      items,
      subtotal,
      tax,
      total: Number((subtotal + tax).toFixed(2)),
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentStatus,
      stripeSessionId: data.stripeSessionId,
    });
    await Promise.all(data.items.map(item =>
      this.productsService.decreaseStock(item.productId, item.quantity),
    ));
    return order;
  }
}
