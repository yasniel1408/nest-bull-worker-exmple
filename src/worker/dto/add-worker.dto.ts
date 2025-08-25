import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength, MaxLength } from 'class-validator';

export class AddWorkerDto {
  @ApiProperty({
    description: 'Mensaje personalizado para el worker',
    example: 'Obteniendo chiste épico de Chuck Norris!',
    required: false,
    minLength: 1,
    maxLength: 200,
  })
  @IsOptional()
  @IsString({ message: 'El mensaje debe ser una cadena de texto' })
  @MinLength(1, { message: 'El mensaje debe tener al menos 1 caracter' })
  @MaxLength(200, { message: 'El mensaje no puede tener más de 200 caracteres' })
  message?: string;
} 