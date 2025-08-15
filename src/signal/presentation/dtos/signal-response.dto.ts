import { ApiProperty } from '@nestjs/swagger';

export class SignalResponseDto {
  @ApiProperty({
    example: '60d5f3f7e3b4b6b3f8e3b4b6',
    description: 'The unique identifier of the signal',
  })
  id: string;

  @ApiProperty({ example: 'device-123', description: 'The ID of the device' })
  deviceId: string;

  @ApiProperty({
    example: 1678886400000,
    description: 'Timestamp of the signal',
  })
  time: number;

  @ApiProperty({
    example: 10,
    description: 'The number of data points in the signal',
  })
  dataLength: number;

  @ApiProperty({
    example: [
      [1678886400001, [0.1, 0.2, 10]],
      [1678886400002, [0.2, 0.3, 20]],
    ],
    description:
      'The signal data, as an array of [timestamp, [x, y, speed]] tuples',
  })
  data: [number, [number, number, number]][];
}
