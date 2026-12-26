import dns from 'node:dns'; // FIX: my ISP's DNS can't resolve MongoDB Atlas (querySrv ECONNREFUSED).
// So I'm telling Node to use Google and Cloudflare DNS instead.
dns.setServers(['8.8.8.8', '1.1.1.1']);
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './libs/interceptor/Logging.interceptor';
// @ts-ignore
import {graphqlUploadExpress} from "graphql-upload";
import * as express from 'express';
import { WsAdapter } from '@nestjs/platform-ws';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // Express + Nest = app                                                                                         
  app.useGlobalPipes(new ValidationPipe); // Validation Integration Globally 
  app.useGlobalInterceptors(new LoggingInterceptor());
  app.enableCors({origin: true, credentials: true}); 
  app.use(graphqlUploadExpress({maxFileSize: 15000000, maxFiles: 10}));
  app.use('/uploads', express.static('/uploads'));

  app.useWebSocketAdapter(new WsAdapter(app));
  await app.listen(process.env.PORT_API ?? 3000);
}
bootstrap();
