import { Body, Controller, HttpCode, HttpStatus, Param, Post, Put } from '@nestjs/common';

import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreatePhysicalProductDto } from './dtos/create-physical-product.dto';
import { DigitalProductsService } from './services/digital-product.service';
import { PhysicalProductService } from './services/physical-product.service';
import { CreateDigitalProductDto } from './dtos/create-digital-product.dto';
import { ContentTypeEnum } from 'src/common/enums/swagger.enum';

@ApiTags('Product')
@Controller('product')
export class ProductController {
  constructor(
    private readonly digitalProductsService: DigitalProductsService,
    private readonly physicalProductService: PhysicalProductService,
  ) {}
  @Post('physical')
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreatePhysicalProductDto })
  @ApiConsumes(ContentTypeEnum.Form, ContentTypeEnum.Json)
  @ApiOperation({ summary: 'Create Physical Product (Draft/Publish)' })
  @ApiResponse({ status: 201, description: 'Created successfully' })
  createPhysical(@Body() createDto: CreatePhysicalProductDto) {
    return this.physicalProductService.create(createDto);
  }

  @Post('digital')
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateDigitalProductDto })
  @ApiConsumes(ContentTypeEnum.Form, ContentTypeEnum.Json)
  @ApiOperation({ summary: 'Create Digital Product (Draft/Publish)' })
  @ApiResponse({ status: 201, description: 'Created successfully' })
  createDigital(@Body() createDto: CreateDigitalProductDto) {
    return this.digitalProductsService.create(createDto);
  }

  @ApiOperation({ summary: 'Update Digital Product' })
  @ApiResponse({ status: 200, description: 'Updated successfully' })
  @Put('digital/:id')
  @HttpCode(HttpStatus.OK)
  updateDigital(
    @Param('id') id: string,
    @Body() updateDto: CreateDigitalProductDto,
  ) {
    return this.digitalProductsService.update(id, updateDto);
  }
}
