import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Product } from './product.model';
import { Types } from 'mongoose';

// کلاس کمکی برای ابعاد
class Dimensions {
  @Prop() length: number;
  @Prop() width: number;
  @Prop() height: number;
}

class VariantGroup {
  @Prop({ required: true }) name: string; // e.g., "Color
  @Prop({ type: [String], required: true }) values: string[]; // e.g., ["Red", "Blue"]
}

class SKUItem {
  @Prop({ required: true }) sku: string; 
  @Prop({ required: true }) price: number;
  @Prop({ required: true }) quantity: number;
  @Prop() externalId?: string;
  
 
  @Prop({ type: Map, of: String }) 
  attributes: Map<string, string>;
}

@Schema()
export class PhysicalProduct extends Product {
  @Prop({ type: [VariantGroup], default: [] })
  variantGroups: VariantGroup[];
  @Prop({ type: [SKUItem], default: [] })
  skus: SKUItem[];
  @Prop({ type: Dimensions })
  dimensions: Dimensions;

  @Prop()
  weight: number;

  @Prop({ type: Types.ObjectId, ref: 'ShippingMethod' })
  shippingMethodId: Types.ObjectId;
}

export const PhysicalProductSchema = SchemaFactory.createForClass(PhysicalProduct);