import { Injectable, Logger } from '@nestjs/common';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateSignalDto } from '../../../signal/presentation/dtos/create-signal.dto';
import { SignalUsecase } from '../../../signal/application/usecases/signal.usecase';
import {
  XRAY_EXCHANGE,
  XRAY_QUEUE,
  XRAY_ROUTING_KEY,
} from '../../../common/messaging';

// Define interfaces for the message formats
interface NewFormatMessage {
  deviceId: string;
  time: number;
  data: Array<{
    time: number;
    point: {
      x: number;
      y: number;
      speed: number;
    };
  }>;
}

interface OldFormatMessage {
  [deviceId: string]: {
    time: number;
    data: Array<[number, [number, number, number]]>;
  };
}

interface DataEntry {
  time: number;
  coordinates: {
    x: number;
    y: number;
    speed: number;
  };
}

@Injectable()
export class ConsumerUsecase {
  private readonly logger = new Logger(ConsumerUsecase.name);

  constructor(private readonly signal_usecase: SignalUsecase) {}

  @RabbitSubscribe({
    exchange: XRAY_EXCHANGE,
    routingKey: XRAY_ROUTING_KEY,
    queue: XRAY_QUEUE,
  })
  public async handleXrayData(message: any): Promise<void> {
    this.logger.log(`Received message: ${JSON.stringify(message)}`);

    // Handle both old and new message formats
    let device_id: string;
    let data_payload: { time: number; data: any[] };

    // Check if message is in the new format (with deviceId as a property)
    if (
      message &&
      typeof message === 'object' &&
      'deviceId' in message &&
      'time' in message &&
      'data' in message
    ) {
      device_id = message.deviceId as string;
      data_payload = {
        time: message.time as number,
        data: message.data as any[],
      };
    } else if (message && typeof message === 'object') {
      // Original format with device_id as key
      const keys = Object.keys(message);
      if (keys.length > 0) {
        device_id = keys[0];
        data_payload = message[device_id] as { time: number; data: any[] };
      } else {
        this.logger.error('Invalid message format received: empty object');
        return;
      }
    } else {
      this.logger.error('Invalid message format received: not an object');
      return;
    }

    if (!device_id || !data_payload) {
      this.logger.error('Invalid message format received.');
      return;
    }

    const create_signal_dto: CreateSignalDto = plainToInstance(CreateSignalDto, {
      deviceId: device_id,
      time: data_payload.time,
      data: data_payload.data.map((entry: any): DataEntry => {
        // Handle the new format where entry has time and point properties
        if (typeof entry === 'object' && entry !== null && 'time' in entry && 'point' in entry) {
          const time = Number(entry.time);
          const point = entry.point as { x: number; y: number; speed: number };
          
          return {
            time,
            coordinates: {
              x: Number(point.x),
              y: Number(point.y),
              speed: Number(point.speed),
            },
          };
        }
        // Handle the original format where entry is [time, [x, y, speed]]
        if (Array.isArray(entry) && entry.length >= 2 && Array.isArray(entry[1]) && entry[1].length >= 3) {
          return {
            time: Number(entry[0]),
            coordinates: {
              x: Number(entry[1][0]),
              y: Number(entry[1][1]),
              speed: Number(entry[1][2]),
            },
          };
        }
        
        // Fallback for unexpected format
        this.logger.warn(`Unexpected data entry format: ${JSON.stringify(entry)}`);
        return {
          time: 0,
          coordinates: { x: 0, y: 0, speed: 0 },
        };
      }),
    });

    const errors = await validate(create_signal_dto);

    if (errors.length > 0) {
      this.logger.error(`Validation failed: ${JSON.stringify(errors)}`);
      return;
    }

    try {
      await this.signal_usecase.create(create_signal_dto);
      this.logger.log(`Successfully stored signal for device ${device_id}`);
    } catch (error) {
      this.logger.error(
        `Failed to store signal for device ${device_id}: ${(error as Error).message}`,
      );
    }
  }
}
