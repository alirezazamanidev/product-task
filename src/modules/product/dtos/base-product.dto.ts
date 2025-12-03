import { ApiProperty } from '@nestjs/swagger';
import { 
  IsString, IsNotEmpty, IsEnum, IsOptional, Length, IsArray, 
  ValidateIf, ArrayMinSize, IsMongoId 
} from 'class-validator';
import { ProductStatus, ProductType, ProductVisibility } from '../enums/product.enum';

export class BaseProductDto {
  @ApiProperty({ 
    description: 'The title of the product. Required for both Draft and Published states.',
    example: 'Awesome T-Shirt',
    minLength: 1,
    maxLength: 100
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  title: string;

  @ApiProperty({ 
    description: 'Determines the validation rules. DRAFT allows empty fields, PUBLISHED requires full data.',
    enum: ProductStatus,
    example: ProductStatus.DRAFT 
  })
  @IsEnum(ProductStatus)
  status: ProductStatus;

  @ApiProperty({ 
    description: 'Type of product (Physical or Digital)',
    enum: ProductType 
  })
  @IsEnum(ProductType)
  type: ProductType;
  @ApiProperty({ 
    description: 'Detailed description. Required only if status is PUBLISHED.',
    required: false,
    example: 'This is a very high quality product...' 
  })
  @ValidateIf(o => o.status === ProductStatus.PUBLISHED) // شرط: اگر پابلیش بود چک کن
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ 
    description: 'List of image URLs. At least one image required for PUBLISHED.',
    required: false,
    type: [String],
    example: ['https://cdn.example.com/img1.jpg']
  })
  @ValidateIf(o => o.status === ProductStatus.PUBLISHED)
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one image is required to publish.' })
  @IsString({ each: true })
  images: string[];

  @ApiProperty({ 
    description: 'The ID of the collection this product belongs to.',
    required: false,
    example: '64f1b2c3e4b0d1e2f3a4b5c6' 
  })
  @ValidateIf(o => o.status === ProductStatus.PUBLISHED)
  @IsMongoId({ message: 'Valid Collection ID is required to publish.' })
  collectionId: string;

  @ApiProperty({ 
    description: 'Visibility status of the product.',
    enum: ProductVisibility,
    default: ProductVisibility.PUBLIC,
    required: false
  })
  @IsOptional()
  @IsEnum(ProductVisibility)
  visibility?: ProductVisibility;

  @ApiProperty({ 
    description: 'External ID from ERP or other systems.',
    required: false,
    example: 'EXT-12345' 
  })
  @IsOptional()
  @IsString()
  externalId?: string;
}