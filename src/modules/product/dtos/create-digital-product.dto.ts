import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, Min, IsUrl, ValidateIf } from 'class-validator';
import { BaseProductDto } from './base-product.dto';
import { ProductStatus } from '../enums/product.enum';

export class CreateDigitalProductDto extends BaseProductDto {

  @ApiProperty({ 
    description: 'Price of the digital product. Required for PUBLISHED.',
    required: false,
    example: 29.99 
  })
  @ValidateIf(o => o.status === ProductStatus.PUBLISHED)
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ 
    description: 'Available quantity (e.g. license keys). Required for PUBLISHED.',
    required: false,
    example: 100 
  })
  @ValidateIf(o => o.status === ProductStatus.PUBLISHED)
  @IsNumber()
  @Min(0)
  quantity: number;

  @ApiProperty({ 
    description: 'Message sent to customer after purchase.',
    required: false,
    example: 'Here is your download link...' 
  })
  @IsOptional()
  @IsString()
  deliveryMessageText?: string;

  @ApiProperty({ 
    description: 'Direct download URL. Must be valid URL if provided.',
    required: false,
    example: 'https://example.com/download/file.zip' 
  })
  @IsOptional()
  @IsUrl()
  deliveryUrl?: string;
}