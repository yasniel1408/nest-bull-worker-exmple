import { ApiProperty } from '@nestjs/swagger';

export class QueueJobDto {
  @ApiProperty({
    description: 'ID del trabajo',
    example: '1',
  })
  id: string;

  @ApiProperty({
    description: 'Datos del trabajo',
    example: {
      message: 'Obteniendo chiste de Chuck Norris...',
      timestamp: '2024-01-20T10:20:00.000Z'
    },
  })
  data: any;

  @ApiProperty({
    description: 'Estado del trabajo',
    example: 'waiting',
    enum: ['waiting', 'active', 'completed', 'failed', 'delayed'],
  })
  status: string;

  @ApiProperty({
    description: 'Progreso del trabajo (0-100)',
    example: 0,
  })
  progress: number;
}

export class QueueInfoDto {
  @ApiProperty({
    description: 'Nombre de la cola',
    example: 'chuck-norris-queue',
  })
  name: string;

  @ApiProperty({
    description: 'Trabajos esperando ser procesados',
    example: 2,
  })
  waiting: number;

  @ApiProperty({
    description: 'Trabajos activos (siendo procesados)',
    example: 0,
  })
  active: number;

  @ApiProperty({
    description: 'Trabajos completados',
    example: 5,
  })
  completed: number;

  @ApiProperty({
    description: 'Trabajos fallidos',
    example: 0,
  })
  failed: number;

  @ApiProperty({
    description: 'Trabajos con retraso',
    example: 1,
  })
  delayed: number;

  @ApiProperty({
    description: 'Lista de trabajos activos/pendientes',
    type: [QueueJobDto],
  })
  jobs: QueueJobDto[];
} 