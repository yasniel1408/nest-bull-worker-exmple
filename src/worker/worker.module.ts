import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { WorkerController } from './worker.controller';
import { ChuckNorrisProcessor } from './chuck-norris.processor';
import { ChuckNorrisService } from './chuck-norris.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'chuck-norris-queue',
    }),
  ],
  controllers: [WorkerController],
  providers: [ChuckNorrisProcessor, ChuckNorrisService],
})
export class WorkerModule {} 