import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SignalController } from '../../presentation';
import { Signal, SignalSchema, SignalRepository } from '../../domain';
import { SignalUsecase } from '../../application';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Signal.name, schema: SignalSchema }]),
  ],
  controllers: [SignalController],
  providers: [
    SignalUsecase,
    {
      provide: 'ISignalRepository',
      useClass: SignalRepository,
    },
  ],
  exports: [SignalUsecase],
})
export class SignalModule {}
