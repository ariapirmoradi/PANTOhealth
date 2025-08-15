import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ConsumerModule } from './consumer/infrastructure';
import { SignalModule } from './signal/infrastructure';
import { ProducerModule } from './producer/infrastructure';
import { MessagingModule } from './common/messaging';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config_service: ConfigService) => ({
        uri: config_service.get<string>('MONGO_URI'),
      }),
      inject: [ConfigService],
    }),
    MessagingModule,
    ConsumerModule,
    SignalModule,
    ProducerModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
