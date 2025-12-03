import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Product } from './product.model';

@Schema()
export class DigitalProduct extends Product {
  // در دیجیتال قیمت و تعداد تک است
  @Prop() price: number;
  @Prop() quantity: number;
  
  @Prop() deliveryMessageText: string;
  @Prop() deliveryUrl: string;
}

export const DigitalProductSchema = SchemaFactory.createForClass(DigitalProduct);