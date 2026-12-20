import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RedisService } from '../redis/redis.service';
import { Category, CategoryDocument } from './schemas/category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name) private readonly categoryModel: Model<CategoryDocument>,
    private readonly redis: RedisService,
  ) {}

  async findAll(): Promise<CategoryDocument[]> {
    const cached = await this.redis.get<CategoryDocument[]>('categories:all');
    if (cached) return cached;
    const categories = await this.categoryModel.find().sort({ name: 1 }).exec();
    await this.redis.set('categories:all', categories, 600);
    return categories;
  }

  async create(dto: CreateCategoryDto): Promise<CategoryDocument> {
    const category = await this.categoryModel.create(dto);
    await this.redis.delete('categories:all');
    return category;
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.categoryModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Category not found');
    await this.redis.delete('categories:all');
  }
}
