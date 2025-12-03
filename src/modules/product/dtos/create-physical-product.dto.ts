import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsNumber, Min, IsArray, ValidateNested, ArrayMinSize, ArrayMaxSize, ValidateIf } from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { BaseProductDto } from './base-product.dto';
import { ProductStatus } from '../enums/product.enum';

class VariantGroupDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  values: string[];
}

class SkuDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  sku: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  quantity: number;

  @ApiProperty()
  @IsOptional()
  attributes: Record<string, string>;
}

class DimensionsDto {
  @ApiProperty() @IsNumber() length: number;
  @ApiProperty() @IsNumber() width: number;
  @ApiProperty() @IsNumber() height: number;
}

export class CreatePhysicalProductDto extends BaseProductDto {
  @ApiProperty({ type: [VariantGroupDto], required: false })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? JSON.parse(value) : value))
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VariantGroupDto)
  @ValidateIf((o) => o.status === ProductStatus.PUBLISHED)
  @ArrayMinSize(1)
  variantGroups: VariantGroupDto[];

  @ApiProperty({ type: [SkuDto], required: false })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? JSON.parse(value) : value))
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SkuDto)
  @ValidateIf((o) => o.status === ProductStatus.PUBLISHED)
  @ArrayMinSize(1)
  skus: SkuDto[];

  @ApiProperty({ required: false })
  @ValidateIf((o) => o.status === ProductStatus.PUBLISHED)
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  weight: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? JSON.parse(value) : value))
  @ValidateNested()
  @Type(() => DimensionsDto)
  dimensions: DimensionsDto;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  shippingMethodId: string;
}