import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configurar validación global
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  const port = process.env.PORT || 3000;

  // Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('Chuck Norris Bull Queue API')
    .setDescription('API para gestionar workers que obtienen chistes de Chuck Norris usando Bull Queue y Redis')
    .setVersion('1.0')
    .addTag('workers', 'Operaciones relacionadas con workers de Chuck Norris')
    .addServer(`http://localhost:${port}`, `Servidor de desarrollo - Puerto ${port}`)
    .setContact(
      'Desarrollador',
      'https://api.chucknorris.io',
      'dev@chucknorris.com'
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: `Chuck Norris Bull Queue API - Puerto ${port}`,
    customfavIcon: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
    customCss: `
      .topbar-wrapper img { content: url('https://api.chucknorris.io/img/avatar/chuck-norris.png'); }
      .swagger-ui .topbar { background-color: #1b1b1b; }
    `,
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      showExtensions: true,
      showCommonExtensions: true,
    },
  });
  
  console.log('🚀 Aplicación NestJS iniciada');
  console.log('📋 Endpoints disponibles:');
  console.log('   POST /workers/add-chuck-norris - Agregar worker que obtendrá chiste de Chuck Norris');
  console.log(`📚 Documentación Swagger: http://localhost:${port}/api/docs`);
  console.log('🔗 Redis debe estar corriendo en localhost:6379');
  await app.listen(port);
  console.log(`🎯 Servidor corriendo en http://localhost:${port}`);
  console.log(`📖 Swagger UI disponible en: http://localhost:${port}/api/docs`);
}
bootstrap(); 