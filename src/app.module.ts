import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { WorkerModule } from './worker/worker.module';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6379,
      },
    }),
    WorkerModule,
  ],
})
export class AppModule {} 