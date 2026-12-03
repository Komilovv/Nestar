import dns from 'node:dns'; // FIX: my ISP's DNS can't resolve MongoDB Atlas (querySrv ECONNREFUSED).
// So I'm telling Node to use Google and Cloudflare DNS instead.
dns.setServers(['8.8.8.8', '1.1.1.1']);
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT_API ?? 3000);
}
bootstrap();
