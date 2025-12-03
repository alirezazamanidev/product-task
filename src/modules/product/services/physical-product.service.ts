import { InjectModel } from '@nestjs/mongoose';
import { BaseProductService } from './base-product.service';
import { Product } from '../models/product.model';
import { Model } from 'mongoose';
import { ProductType } from '../enums/product.enum';
import { BadRequestException } from '@nestjs/common/exceptions/bad-request.exception';
import { CreatePhysicalProductDto } from '../dtos/create-physical-product.dto';
import { PhysicalProduct } from '../models/physical-product.model';

export class PhysicalProductService extends BaseProductService {
  constructor(@InjectModel(Product.name) productModel: Model<Product>) {
    super(productModel);
  }

  async create(dto: CreatePhysicalProductDto): Promise<{ message: string; productId: string }> {
    const slug = this.generateSlug(dto.title);
    const parentSku = this.generateSku('PHY', dto.externalId);
    
    const skusList = Array.isArray(dto.skus) ? dto.skus.map((s) => s.sku) : [];

    this.validateVariantConsistency(dto);

    await Promise.all([
      this.validateUniqueness('slug', slug),
      this.validateUniqueness('sku', parentSku),
      skusList.length > 0 ? this.validateBatchSkus(skusList) : Promise.resolve(),
    ]);

    const newProduct = new this.productModel({
      ...dto,
      slug,
      sku: parentSku,
      type: ProductType.PHYSICAL,
      variantGroups: dto.variantGroups || [],
      skus: dto.skus || [],
    });

    await newProduct.save();

    return {
      message: 'Physical product created successfully',
      productId: newProduct._id.toString(),
    };
  }

  private validateVariantConsistency(dto: CreatePhysicalProductDto) {
    if (!Array.isArray(dto.variantGroups) || dto.variantGroups.length === 0) return;
    if (!Array.isArray(dto.skus) || dto.skus.length === 0) return;

    const groupNames = dto.variantGroups.map((g) => g.name);

    dto.skus.forEach((skuItem, index) => {
      const skuAttributes = Object.keys(skuItem.attributes || {});
      
      if (skuAttributes.length !== groupNames.length) {
        throw new BadRequestException(
          `SKU at index ${index} (${skuItem.sku}) has missing or extra attributes.`,
        );
      }

      const hasAllGroups = groupNames.every((name) => skuAttributes.includes(name));
      if (!hasAllGroups) {
        throw new BadRequestException(
          `SKU at index ${index} attributes do not match variant groups.`,
        );
      }
    });
  }

  private async validateBatchSkus(skus: string[]) {
    if (!skus || skus.length === 0) return;
    
    const existingProduct = await this.productModel
      .findOne({ 'skus.sku': { $in: skus } })
      .select('skus.sku')
      .lean();

    if (existingProduct) {
      const foundSku = (existingProduct as unknown as PhysicalProduct).skus.find((s) => 
        skus.includes(s.sku)
      );
      throw new BadRequestException(
        `SKU "${foundSku?.sku}" already exists in another product.`,
      );
    }
  }
}