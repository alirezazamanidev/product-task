import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProductModule } from './modules/product/product.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
 
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGO_URI),
    ProductModule
  ],
})
export class AppModule {}
