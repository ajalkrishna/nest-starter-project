import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AuthenticationModule } from '../src/authentication/authentication.module.js';

@Module({
  imports: [AuthenticationModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
