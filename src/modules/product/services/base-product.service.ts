import { FilterQuery, Model } from 'mongoose';

import { ConflictException, InternalServerErrorException } from '@nestjs/common';
import { Product } from '../models/product.model';

export abstract class BaseProductService {
  constructor(protected readonly productModel: Model<Product>) {}
    
  protected generateSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  protected generateSku(prefix: string, externalId?: string): string {
    return externalId || `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }
  protected async validateUniqueness(field: keyof Product, value: any, excludeId?: string): Promise<void> {
    if (!value) return;
    const filter: FilterQuery<Product> = { [field]: value };
    if (excludeId) {
      filter._id = { $ne: excludeId };
    }
    const exists = await this.productModel.exists(filter);

    if (exists) {
      throw new ConflictException(`Product with this ${field} already exists: '${value}'`);
    }
  }

}