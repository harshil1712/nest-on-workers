import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { httpServerHandler } from 'cloudflare:node';

const app = await NestFactory.create(AppModule);
await app.init();
const server = app.getHttpServer();
server.listen(3000);

export default httpServerHandler({ port: 3000 });
