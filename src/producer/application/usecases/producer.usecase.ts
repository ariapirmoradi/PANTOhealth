import { Injectable } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { XRAY_EXCHANGE, XRAY_ROUTING_KEY } from '../../../common/messaging';

@Injectable()
export class ProducerUsecase {
  constructor(private readonly amqp_connection: AmqpConnection) {}

  public async send_xray_data() {
    const sample_data = {
      deviceId: `device-${Math.floor(Math.random() * 1000)}`,
      time: Date.now(),
      data: [
        {
          time: Date.now() + 1,
          point: {
            x: Math.random(),
            y: Math.random(),
            speed: Math.random() * 100,
          },
        },
        {
          time: Date.now() + 2,
          point: {
            x: Math.random(),
            y: Math.random(),
            speed: Math.random() * 100,
          },
        },
      ],
    };

    await this.amqp_connection.publish(
      XRAY_EXCHANGE,
      XRAY_ROUTING_KEY,
      sample_data,
    );

    return { message: 'X-Ray data sent successfully!', data: sample_data };
  }
}
