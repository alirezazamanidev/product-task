import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './models/product.model';
import { ProductType } from './enums/product.enum';
import { PhysicalProductSchema } from './models/physical-product.model';
import { DigitalProductSchema } from './models/digital-product.schema';
import { DigitalProductsService } from './services/digital-product.service';
import { PhysicalProductService } from './services/physical-product.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Product.name,
        schema: ProductSchema,
        discriminators: [
          { name: ProductType.PHYSICAL, schema: PhysicalProductSchema },
          { name: ProductType.DIGITAL, schema: DigitalProductSchema },
        ],
      },
    ]),
  ],
  controllers: [ProductController],
  providers: [DigitalProductsService,PhysicalProductService],
})
export class ProductModule {}
