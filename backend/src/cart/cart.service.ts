import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ProductsService } from '../products/products.service';
import { Cart, CartDocument } from './schemas/cart.schema';
import { UpdateCartDto } from './dto/update-cart.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart.name) private readonly cartModel: Model<CartDocument>,
    private readonly productsService: ProductsService,
  ) {}

  async getCart(userId: string): Promise<CartDocument> {
    return this.cartModel.findOneAndUpdate(
      { userId: new Types.ObjectId(userId) },
      { $setOnInsert: { items: [] } },
      { upsert: true, new: true },
    ).exec();
  }

  async updateCart(userId: string, dto: UpdateCartDto): Promise<CartDocument> {
    for (const item of dto.items) {
      const product = await this.productsService.findById(item.productId);
      if (item.quantity > product.stock) {
        throw new BadRequestException(`Only ${product.stock} units of ${product.title} are available`);
      }
    }
    return this.cartModel.findOneAndUpdate(
      { userId: new Types.ObjectId(userId) },
      { items: dto.items },
      { upsert: true, new: true },
    ).exec();
  }

  async clearCart(userId: string): Promise<void> {
    await this.cartModel.updateOne(
      { userId: new Types.ObjectId(userId) },
      { items: [] },
    ).exec();
  }
}
