import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Patch,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SignalUsecase, SignalMap } from '../../../application';
import {
  CreateSignalDto,
  SignalResponseDto,
  UpdateSignalDto,
} from '../../dtos';

@ApiTags('Signal')
@Controller('signal')
export class SignalController {
  constructor(private readonly signal_usecase: SignalUsecase) {}

  @Post()
  @ApiOperation({ summary: 'Create a new signal' })
  @ApiResponse({
    status: 201,
    description: 'The signal has been successfully created.',
    type: SignalResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  public async Create(
    @Body() create_signal_dto: CreateSignalDto,
  ): Promise<SignalResponseDto> {
    const signal = await this.signal_usecase.create(create_signal_dto);
    return new SignalMap(signal).serialize() as SignalResponseDto;
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all signals' })
  @ApiResponse({
    status: 200,
    description: 'A list of all signals.',
    type: [SignalResponseDto],
  })
  public async FindAll(): Promise<SignalResponseDto[]> {
    const signals = await this.signal_usecase.find_all();
    return new SignalMap(signals).serialize() as SignalResponseDto[];
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a signal by its ID' })
  @ApiResponse({
    status: 200,
    description: 'The signal with the specified ID.',
    type: SignalResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Signal not found.' })
  public async FindOne(@Param('id') id: string): Promise<SignalResponseDto> {
    const signal = await this.signal_usecase.find_by_id(id);
    if (!signal) {
      throw new NotFoundException(`Signal with ID ${id} not found`);
    }
    return new SignalMap(signal).serialize() as SignalResponseDto;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a signal by its ID' })
  @ApiResponse({
    status: 200,
    description: 'The signal has been successfully updated.',
    type: SignalResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Signal not found.' })
  public async Update(
    @Param('id') id: string,
    @Body() update_signal_dto: UpdateSignalDto,
  ): Promise<SignalResponseDto> {
    const signal = await this.signal_usecase.update(id, update_signal_dto);
    if (!signal) {
      throw new NotFoundException(`Signal with ID ${id} not found`);
    }
    return new SignalMap(signal).serialize() as SignalResponseDto;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a signal by its ID' })
  @ApiResponse({
    status: 200,
    description: 'The signal has been successfully deleted.',
    type: SignalResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Signal not found.' })
  public async Remove(@Param('id') id: string): Promise<SignalResponseDto> {
    const signal = await this.signal_usecase.remove(id);
    if (!signal) {
      throw new NotFoundException(`Signal with ID ${id} not found`);
    }
    return new SignalMap(signal).serialize() as SignalResponseDto;
  }
}
