import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import {
  ProductStatus,
  ProductType,
  ProductVisibility,
} from '../enums/product.enum';

@Schema({
  discriminatorKey: 'type',
  timestamps: true,
  toJSON: { virtuals: true },
  id: false,
})
export class Product extends Document {
  @Prop({ required: true, maxlength: 100, trim: true })
  title: string;
  @Prop({ trim: true })
  description: string;
  @Prop({ required: true, unique: true, trim: true })
  slug: string;
  @Prop({ required: true, unique: true, index: true, trim: true })
  sku: string;
  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ type: Types.ObjectId, ref: 'Collection', required: false })
  collectionId: Types.ObjectId;
  @Prop({ enum: ProductVisibility, default: ProductVisibility.PUBLIC })
  visibility: ProductVisibility;

  @Prop({ enum: ProductStatus, default: ProductStatus.DRAFT, index: true })
  status: ProductStatus;

  type: ProductType;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ title: 'text', description: 'text', sku: 'text' });