import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Product } from './product.model';
import { Types } from 'mongoose';

@Schema({ _id: false }) 
export class Dimensions {
  @Prop({ required: true, min: 0 }) length: number;
  @Prop({ required: true, min: 0 }) width: number;
  @Prop({ required: true, min: 0 }) height: number;
}
const DimensionsSchema = SchemaFactory.createForClass(Dimensions);

// --- ۲. گروه‌های تنوع (Variant Groups) ---
// مثال: { name: "Color", values: ["Red", "Blue"] }
@Schema({ _id: false })
export class VariantGroup {
  @Prop({ required: true }) 
  name: string; 

  @Prop({ type: [String], required: true }) 
  values: string[];
}
const VariantGroupSchema = SchemaFactory.createForClass(VariantGroup);
@Schema() 
export class SKUItem {
    
  @Prop({ required: true }) 
  sku: string; 

  @Prop({ required: true, min: 0 }) 
  price: number;

  @Prop({ required: true, min: 0 }) 
  quantity: number;

  @Prop() 
  externalId?: string; // کد در نرم‌افزار حسابداری
  
  // ویژگی‌های خاص این SKU
  // مثال: { "Color": "Red", "Size": "L" }
  @Prop({ type: Map, of: String }) 
  attributes: Map<string, string>;
}
const SKUItemSchema = SchemaFactory.createForClass(SKUItem);

@Schema()
export class PhysicalProduct extends Product { // ارث‌بری از کلاس Product
  
  // آرایه‌ای از گروه‌های واریانت
  @Prop({ type: [VariantGroupSchema], default: [] })
  variantGroups: VariantGroup[];

  // ماتریس SKU ها (تمام ترکیب‌های ممکن)
  @Prop({ type: [SKUItemSchema], default: [] })
  skus: SKUItem[];

  // ابعاد بسته بندی
  @Prop({ type: DimensionsSchema })
  dimensions: Dimensions;

  // وزن به گرم
  @Prop({ required: true, min: 0 })
  weight: number;

  // روش ارسال (ارتباط با کالکشن دیگر)
  @Prop({ type: Types.ObjectId, ref: 'ShippingMethod' })
  shippingMethodId: Types.ObjectId;
}

export const PhysicalProductSchema = SchemaFactory.createForClass(PhysicalProduct);