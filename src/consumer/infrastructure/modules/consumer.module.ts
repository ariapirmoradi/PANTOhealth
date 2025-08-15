import { Module } from '@nestjs/common';
import { ConsumerUsecase } from '../../application';
import { SignalModule } from '../../../signal/infrastructure';

@Module({
  imports: [SignalModule],
  providers: [ConsumerUsecase],
  exports: [ConsumerUsecase],
})
export class ConsumerModule {}
