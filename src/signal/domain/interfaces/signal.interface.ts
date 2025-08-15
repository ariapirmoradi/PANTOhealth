import { Document } from 'mongoose';

export interface ISignal extends Document {
  readonly deviceId: string;
  readonly time: number;
  readonly data: [number, [number, number, number]][];
  // readonly data: { time: number; coordinates: { x: number; y: number; speed: number } }[];
  readonly dataLength: number;
}
