import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RedisService } from '../redis/redis.service';
import { CreateProductDto, UpdateProductDto } from './dto/product.dto';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<ProductDocument>,
    private readonly redis: RedisService,
  ) {}

  async findAll(category?: string): Promise<ProductDocument[]> {
    const cacheKey = `products:${category ?? 'all'}`;
    const cached = await this.redis.get<ProductDocument[]>(cacheKey);
    if (cached) return cached;
    const filter = category ? { category, isActive: true } : { isActive: true };
    const products = await this.productModel.find(filter).sort({ createdAt: -1 }).exec();
    await this.redis.set(cacheKey, products, 300);
    return products;
  }

  async findById(id: string): Promise<ProductDocument> {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async create(dto: CreateProductDto): Promise<ProductDocument> {
    const product = await this.productModel.create(dto);
    await this.redis.invalidatePattern('products:*');
    return product;
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductDocument> {
    const product = await this.productModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!product) throw new NotFoundException('Product not found');
    await this.redis.invalidatePattern('products:*');
    return product;
  }

  async remove(id: string): Promise<void> {
    const product = await this.productModel.findByIdAndDelete(id).exec();
    if (!product) throw new NotFoundException('Product not found');
    await this.redis.invalidatePattern('products:*');
  }

  async decreaseStock(id: string, quantity: number): Promise<void> {
    const product = await this.productModel.findOneAndUpdate(
      { _id: id, stock: { $gte: quantity } },
      { $inc: { stock: -quantity } },
      { new: true },
    ).exec();
    if (!product) throw new NotFoundException('Product unavailable or out of stock');
    await this.redis.invalidatePattern('products:*');
  }
}
