import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ required: true, trim: true })
  description!: string;

  @Prop({ required: true, min: 0 })
  price!: number;

  @Prop({ required: true, min: 0 })
  stock!: number;

  @Prop({ required: true, lowercase: true, trim: true })
  category!: string;

  @Prop({ required: true })
  image!: string;

  @Prop({ type: [String], default: [] })
  images!: string[];

  @Prop({ default: true })
  isActive!: boolean;

  @Prop({ default: 0 })
  rating!: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
