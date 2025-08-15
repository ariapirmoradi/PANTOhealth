import { IsString, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class DataPoint {
  @ApiProperty({ example: 0.5, description: 'X coordinate' })
  @IsNumber()
  x: number;

  @ApiProperty({ example: 0.8, description: 'Y coordinate' })
  @IsNumber()
  y: number;

  @ApiProperty({ example: 50, description: 'Speed of the point' })
  @IsNumber()
  speed: number;
}

class DataEntry {
  @ApiProperty({
    example: 1678886400000,
    description: 'Timestamp of the data entry',
  })
  @IsNumber()
  time: number;

  @ApiProperty({ type: DataPoint, description: 'Coordinates and speed' })
  @ValidateNested()
  @Type(() => DataPoint)
  coordinates: DataPoint;
}

export class CreateSignalDto {
  @ApiProperty({ example: 'device-123', description: 'The ID of the device' })
  @IsString()
  readonly deviceId: string;

  @ApiProperty({
    example: 1678886400000,
    description: 'Timestamp of the signal',
  })
  @IsNumber()
  readonly time: number;

  @ApiProperty({ type: [DataEntry], description: 'Array of data entries' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DataEntry)
  readonly data: DataEntry[];
}
