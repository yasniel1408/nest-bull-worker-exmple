import { ApiProperty } from '@nestjs/swagger';

export class WorkerResponseDto {
  @ApiProperty({
    description: 'Indica si el worker fue agregado exitosamente',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'Mensaje de confirmación',
    example: 'Worker agregado exitosamente',
  })
  message: string;

  @ApiProperty({
    description: 'ID único del trabajo en la cola',
    example: '1',
  })
  jobId: string;

  @ApiProperty({
    description: 'Fecha y hora cuando se ejecutará el worker (ISO 8601)',
    example: '2024-01-20T10:30:10.000Z',
  })
  executeAt: string;

  @ApiProperty({
    description: 'Descripción de lo que hará el worker',
    example: 'El worker obtendrá un chiste de Chuck Norris en 10 segundos y lo mostrará por consola',
  })
  description: string;
}

export class ErrorResponseDto {
  @ApiProperty({
    description: 'Código de estado HTTP',
    example: 400,
  })
  statusCode: number;

  @ApiProperty({
    description: 'Mensaje de error',
    example: 'Bad Request',
  })
  message: string;

  @ApiProperty({
    description: 'Detalles adicionales del error',
    example: ['El mensaje debe ser una cadena de texto'],
    required: false,
  })
  error?: string[];
} 