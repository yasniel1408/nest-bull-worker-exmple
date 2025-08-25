import { Controller, Post, Body, HttpStatus, Get } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiConsumes,
  ApiProduces,
} from '@nestjs/swagger';
import { AddWorkerDto } from './dto/add-worker.dto';
import { WorkerResponseDto, ErrorResponseDto } from './dto/worker-response.dto';
import { QueueInfoDto } from './dto/queue-info.dto';

@ApiTags('workers')
@Controller('workers')
export class WorkerController {
  constructor(
    @InjectQueue('chuck-norris-queue') private chuckNorrisQueue: Queue,
  ) {}

  @Post('add-chuck-norris')
  @ApiOperation({
    summary: 'Agregar worker de Chuck Norris',
    description: `
    Agrega un worker a la cola de Redis que:
    1. Espera 10 segundos
    2. Llama a la API de Chuck Norris (https://api.chucknorris.io/jokes/random)
    3. Obtiene un chiste aleatorio
    4. Muestra el resultado por consola con formato detallado
    
    El worker se ejecutará de manera asíncrona después del tiempo especificado.
    `,
    operationId: 'addChuckNorrisWorker',
  })
  @ApiConsumes('application/json')
  @ApiProduces('application/json')
  @ApiBody({
    type: AddWorkerDto,
    description: 'Datos para configurar el worker',
    required: false,
    examples: {
      'Mensaje personalizado': {
        summary: 'Con mensaje personalizado',
        description: 'Agregar worker con un mensaje personalizado',
        value: {
          message: 'Obteniendo chiste épico de Chuck Norris! 🥋'
        }
      },
      'Sin mensaje': {
        summary: 'Sin mensaje (usa predeterminado)',
        description: 'Agregar worker sin mensaje personalizado',
        value: {}
      }
    }
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Worker agregado exitosamente a la cola',
    type: WorkerResponseDto,
    example: {
      success: true,
      message: 'Worker agregado exitosamente',
      jobId: '1',
      executeAt: '2024-01-20T10:30:10.000Z',
      description: 'El worker obtendrá un chiste de Chuck Norris en 10 segundos y lo mostrará por consola'
    }
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Datos de entrada inválidos',
    type: ErrorResponseDto,
    example: {
      statusCode: 400,
      message: 'Bad Request',
      error: ['El mensaje debe ser una cadena de texto']
    }
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Error interno del servidor (problemas con Redis)',
    type: ErrorResponseDto,
    example: {
      statusCode: 500,
      message: 'Internal Server Error',
      error: ['No se pudo conectar a Redis']
    }
  })
  async addChuckNorrisWorker(@Body() addWorkerDto: AddWorkerDto): Promise<WorkerResponseDto> {
    try {
      const job = await this.chuckNorrisQueue.add(
        'fetch-chuck-norris-joke',
        {
          message: addWorkerDto.message || 'Solicitando chiste de Chuck Norris...',
          timestamp: new Date().toISOString(),
        },
        {
          delay: 10000, // 10 segundos de retraso
        },
      );

      console.log(`✅ Worker agregado con ID: ${job.id}`);
      console.log(`⏰ Se ejecutará en 10 segundos...`);
      console.log(`💬 Mensaje: ${addWorkerDto.message || 'Mensaje predeterminado'}`);
      
      return {
        success: true,
        message: 'Worker agregado exitosamente',
        jobId: job.id.toString(),
        executeAt: new Date(Date.now() + 10000).toISOString(),
        description: 'El worker obtendrá un chiste de Chuck Norris en 10 segundos y lo mostrará por consola',
      };
         } catch (error) {
       console.error('❌ Error al agregar worker:', error.message);
       throw error;
     }
   }

   @Get('queue-info')
   @ApiOperation({
     summary: 'Obtener información de la cola',
     description: `
     Obtiene información detallada sobre el estado actual de la cola de workers:
     - Número de trabajos en cada estado
     - Lista de trabajos activos y pendientes
     - Estadísticas generales de la cola
     `,
     operationId: 'getQueueInfo',
   })
   @ApiProduces('application/json')
   @ApiResponse({
     status: HttpStatus.OK,
     description: 'Información de la cola obtenida exitosamente',
     type: QueueInfoDto,
     example: {
       name: 'chuck-norris-queue',
       waiting: 2,
       active: 0,
       completed: 5,
       failed: 0,
       delayed: 1,
       jobs: [
         {
           id: '1',
           data: {
             message: 'Obteniendo chiste de Chuck Norris...',
             timestamp: '2024-01-20T10:20:00.000Z'
           },
           status: 'delayed',
           progress: 0
         }
       ]
     }
   })
   @ApiResponse({
     status: HttpStatus.INTERNAL_SERVER_ERROR,
     description: 'Error al obtener información de la cola',
     type: ErrorResponseDto,
   })
   async getQueueInfo(): Promise<QueueInfoDto> {
     try {
       const [waiting, active, completed, failed, delayed] = await Promise.all([
         this.chuckNorrisQueue.getWaiting(),
         this.chuckNorrisQueue.getActive(),
         this.chuckNorrisQueue.getCompleted(),
         this.chuckNorrisQueue.getFailed(),
         this.chuckNorrisQueue.getDelayed(),
       ]);

       // Obtener trabajos activos y con retraso
       const activeJobs = await this.chuckNorrisQueue.getActive();
       const delayedJobs = await this.chuckNorrisQueue.getDelayed();
       const waitingJobs = await this.chuckNorrisQueue.getWaiting();

       const allJobs = [...activeJobs, ...delayedJobs, ...waitingJobs.slice(0, 5)];

       const jobs = allJobs.map(job => ({
         id: job.id.toString(),
         data: job.data,
         status: job.opts.delay && job.opts.delay > Date.now() ? 'delayed' : 
                job.finishedOn ? 'completed' : 
                job.processedOn ? 'active' : 'waiting',
         progress: job.progress(),
       }));

       console.log(`📊 Info de cola solicitada - Esperando: ${waiting.length}, Activos: ${active.length}, Completados: ${completed.length}`);

       return {
         name: 'chuck-norris-queue',
         waiting: waiting.length,
         active: active.length,
         completed: completed.length,
         failed: failed.length,
         delayed: delayed.length,
         jobs,
       };
     } catch (error) {
       console.error('❌ Error al obtener info de la cola:', error.message);
       throw error;
     }
   }
 } 