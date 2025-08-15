import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SignalUsecase } from './signal/application';
import * as fs from 'fs';
import * as path from 'path';
import { CreateSignalDto } from './signal/presentation';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const signalUsecase = app.get(SignalUsecase);

  const filePath = path.join(__dirname, 'common', 'dataset', 'x-ray.json');
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const data = JSON.parse(fileContent) as Record<
    string,
    { time: number; data: [number, [number, number, number]][] }
  >;

  // Process each device in the data
  for (const deviceId in data) {
    if (Object.prototype.hasOwnProperty.call(data, deviceId)) {
      const deviceData = data[deviceId];
      
      // Create a new message format that matches what the consumer expects
      const newFormatMessage = {
        deviceId: deviceId,
        time: deviceData.time,
        data: deviceData.data.map((entry: [number, [number, number, number]]) => {
          return {
            time: entry[0],
            point: {
              x: entry[1][0],
              y: entry[1][1],
              speed: entry[1][2],
            },
          };
        }),
      };
      
      // Create the DTO for the signal service
      const createSignalDto: CreateSignalDto = {
        deviceId: deviceId,
        time: deviceData.time,
        data: deviceData.data.map((entry: [number, [number, number, number]]) => ({
          time: entry[0],
          coordinates: {
            x: entry[1][0],
            y: entry[1][1],
            speed: entry[1][2],
          },
        })),
      };

      try {
        await signalUsecase.create(createSignalDto);
        console.log(`Successfully seeded data for device: ${deviceId}`);
        console.log(
          `Message format that would be sent to consumer: ${JSON.stringify(newFormatMessage).substring(0, 200)}...`,
        );
      } catch (error) {
        console.error(`Failed to seed data for device: ${deviceId}`, error);
      }
    }
  }

  await app.close();
}

void bootstrap();
