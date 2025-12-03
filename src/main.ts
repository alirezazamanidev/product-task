import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getGlobalFilters } from './common/filters';
import { HttpValidationPipe } from './common/pipes/validationn.pipe';
import { SwaggerConfig } from './configs/swagger.config';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.setGlobalPrefix('api');
  app.useGlobalFilters(...getGlobalFilters());
  app.useGlobalPipes(new HttpValidationPipe());

  // swagger config in development
  if (process.env.NODE_ENV === 'development') {

    SwaggerConfig(app);
  }
  await app.listen(process.env.APP_PORT ?? 3000);
  console.log(
    `server running at http://localhost:${process.env.APP_PORT ?? 3000}`,
  );
  console.log(
    `Swagger documentation available at http://localhost:${process.env.APP_PORT ?? 3000}/docs`,
  );
}
bootstrap();
