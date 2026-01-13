import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { TimeInterceptor } from './common/interceptors/time.interceptor';
import { NestExpressApplication } from '@nestjs/platform-express'; // Importante para tipos

async function bootstrap() {
  // Especificamos que es una app Express para acceder a sus métodos de seguridad
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // SEGURIDAD: Ocultar que usamos Express/Node
  app.disable('x-powered-by');
  
  app.enableCors();
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  app.useGlobalInterceptors(new TimeInterceptor());

  await app.listen(3000);
  console.log(`Backend corriendo en: http://localhost:3000`);
}
bootstrap();