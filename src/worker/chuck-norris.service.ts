import { Injectable } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import axios from 'axios';

export class ChuckNorrisJoke {
  @ApiProperty({
    description: 'Categorías del chiste',
    example: [],
    type: [String],
  })
  categories: string[];

  @ApiProperty({
    description: 'Fecha de creación del chiste',
    example: '2020-01-05 13:42:26.194739',
  })
  created_at: string;

  @ApiProperty({
    description: 'URL del ícono de Chuck Norris',
    example: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
  })
  icon_url: string;

  @ApiProperty({
    description: 'ID único del chiste',
    example: 'O2rh2T35Q_CepHY5hLUvZg',
  })
  id: string;

  @ApiProperty({
    description: 'Fecha de última actualización',
    example: '2020-01-05 13:42:26.194739',
  })
  updated_at: string;

  @ApiProperty({
    description: 'URL completa del chiste en la API',
    example: 'https://api.chucknorris.io/jokes/O2rh2T35Q_CepHY5hLUvZg',
  })
  url: string;

  @ApiProperty({
    description: 'El chiste de Chuck Norris',
    example: 'Isla Nublar and Isla Sorna are Chuck Norris\' vacation islands',
  })
  value: string;
}

@Injectable()
export class ChuckNorrisService {
  private readonly apiUrl = 'https://api.chucknorris.io/jokes/random';

  async getRandomJoke(): Promise<ChuckNorrisJoke> {
    try {
      console.log('🌐 Llamando a la API de Chuck Norris...');
      const response = await axios.get<ChuckNorrisJoke>(this.apiUrl);
      console.log('✅ Respuesta recibida exitosamente');
      return response.data;
    } catch (error) {
      console.error('❌ Error al obtener chiste de Chuck Norris:', error.message);
      throw new Error('No se pudo obtener el chiste de Chuck Norris');
    }
  }
} 