import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { ChuckNorrisService } from './chuck-norris.service';

@Processor('chuck-norris-queue')
export class ChuckNorrisProcessor {
  constructor(private readonly chuckNorrisService: ChuckNorrisService) {}

  @Process('fetch-chuck-norris-joke')
  async handleFetchChuckNorrisJoke(job: Job) {
    console.log('\n🎭 ======== EJECUTANDO WORKER ========');
    console.log(`🆔 Job ID: ${job.id}`);
    console.log(`💬 Mensaje: ${job.data.message}`);
    console.log(`⏰ Timestamp: ${job.data.timestamp}`);
    console.log('=====================================\n');

    try {
      // Llamar a la API de Chuck Norris
      const joke = await this.chuckNorrisService.getRandomJoke();
      
      // Mostrar el resultado por consola con formato bonito
      console.log('🎉 ======== CHISTE DE CHUCK NORRIS ========');
      console.log(`🔗 URL: ${joke.url}`);
      console.log(`🆔 ID: ${joke.id}`);
      console.log(`📅 Creado: ${joke.created_at}`);
      console.log(`😂 CHISTE: "${joke.value}"`);
      console.log('=========================================\n');

      return {
        success: true,
        joke: joke.value,
        jokeId: joke.id,
        processedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('❌ ======== ERROR EN WORKER ========');
      console.error(`💥 Error: ${error.message}`);
      console.error('===================================\n');
      
      throw error;
    }
  }
} 