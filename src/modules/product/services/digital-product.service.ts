import { InjectModel } from '@nestjs/mongoose';
import { BaseProductService } from './base-product.service';
import { Product } from '../models/product.model';
import { Model } from 'mongoose';
import { CreateDigitalProductDto } from '../dtos/create-digital-product.dto';
import { ProductType } from '../enums/product.enum';
import { UpdateDigitalProductDto } from '../dtos/update-digital-product.dto';
import { NotFoundException } from '@nestjs/common';
import { CreatePhysicalProductDto } from '../dtos/create-physical-product.dto';

export class DigitalProductsService extends BaseProductService {
  constructor(@InjectModel(Product.name) productModel: Model<Product>) {
    super(productModel);
  }

  async create(
    dto: CreateDigitalProductDto,
  ): Promise<{ message: string; productId: string }> {
    const slug = this.generateSlug(dto.title);
    const sku = this.generateSku('DIG', dto.externalId);
    await Promise.all([
      this.validateUniqueness('slug', slug),
      this.validateUniqueness('sku', sku),
    ]);
    const newProduct = new this.productModel({
      ...dto,
      slug,
      sku,
      type: ProductType.DIGITAL,
    });

    await newProduct.save();

    return {
      message: 'Digital product created successfully',
      productId: newProduct._id.toString(),
    };
  }
async update(id: string, dto: Partial<CreateDigitalProductDto>) {
    
    const existingProduct = await this.productModel.findById(id);
    if (!existingProduct) {
      throw new NotFoundException(`Digital Product with ID ${id} not found`);
    }

  
    if (dto.title && dto.title !== existingProduct.title) {
      const newSlug = this.generateSlug(dto.title);
  
      await this.validateUniqueness('slug', newSlug, id);
      dto['slug'] = newSlug;
    }

 
    const updatedProduct = await this.productModel.findByIdAndUpdate(
      id,
      { $set: dto },
      { new: true, runValidators: true } 
    ).exec();

    return {
      message:'Digital product updated successfully',
      productId:id
    };
  }
}
