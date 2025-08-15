import { Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProducerUsecase } from '../../../application';

@ApiTags('Producer')
@Controller('producer')
export class ProducerController {
  constructor(private readonly producer_usecase: ProducerUsecase) {}

  @Post('send')
  @ApiOperation({ summary: 'Send sample X-Ray data to the message queue' })
  @ApiResponse({
    status: 201,
    description: 'The sample data has been successfully sent.',
  })
  public async SendXrayData() {
    return await this.producer_usecase.send_xray_data();
  }
}
