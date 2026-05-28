import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as helmet from 'helmet';
import * as compression from 'compression';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.use(helmet());
  app.enableCors({ origin: config.get('FRONTEND_URL'), credentials: true });
  app.use(compression());
  app.setGlobalPrefix(config.get('API_PREFIX') || 'api/v1');

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  if (config.get('ENABLE_SWAGGER') === 'true') {
    const docConfig = new DocumentBuilder()
      .setTitle('DineOS API')
      .setDescription('Restaurant Management System')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, docConfig);
    SwaggerModule.setup('docs', app, document);
  }

  await app.listen(config.get('API_PORT') || 3000);
  console.log(` DineOS running on http://localhost:${config.get('API_PORT')}`);
}
bootstrap();