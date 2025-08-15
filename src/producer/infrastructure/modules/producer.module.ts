import { Module } from '@nestjs/common';
import { ProducerController } from '../../presentation';
import { ProducerUsecase } from '../../application';

@Module({
  controllers: [ProducerController],
  providers: [ProducerUsecase],
  exports: [ProducerUsecase],
})
export class ProducerModule {}
