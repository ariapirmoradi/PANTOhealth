import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// @Schema()
// export class Signal extends Document {
//   @Prop({ required: true })
//   deviceId: string;

//   @Prop({ required: true })
//   time: number;

//   @Prop({ type: [[Number, [Number, Number, Number]]], required: true })
//   data: [number, [number, number, number]][];

//   @Prop({ required: true })
//   dataLength: number;
// }


@Schema()
export class Signal extends Document {
  @Prop({ required: true })
  deviceId: string;

  @Prop({ required: true })
  time: number;

  @Prop({
    type: [
      {
        time: { type: Number, required: true },
        coordinates: {
          x: { type: Number, required: true },
          y: { type: Number, required: true },
          speed: { type: Number, required: true },
        },
      },
    ],
    required: true,
  })
  data: { time: number; coordinates: { x: number; y: number; speed: number } }[];

  @Prop({ required: true })
  dataLength: number;
}

export const SignalSchema = SchemaFactory.createForClass(Signal);
