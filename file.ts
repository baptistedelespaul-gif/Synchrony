import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cors());
  await app.listen(4000);
  console.log('🚀 API running at [localhost](http://localhost:4000)');
}
bootstrap();
