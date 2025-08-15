import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ISignal, ISignalRepository } from '../interfaces';
import { Signal } from '../entities/signal.entity';
import { CreateSignalDto, UpdateSignalDto } from '../../presentation';

@Injectable()
export class SignalRepository implements ISignalRepository {
  constructor(
    @InjectModel(Signal.name) private readonly signal_model: Model<ISignal>,
  ) {}

  public async create(create_signal_dto: CreateSignalDto): Promise<ISignal> {
    const data_length = create_signal_dto.data.length;
    const new_signal = new this.signal_model({
      ...create_signal_dto,
      dataLength: data_length,
    });
    return await new_signal.save();
  }

  public async find_all(): Promise<ISignal[]> {
    return await this.signal_model.find().exec();
  }

  public async find_by_id(id: string): Promise<ISignal> {
    const signal = await this.signal_model.findById(id).exec();
    if (!signal) {
      throw new NotFoundException(`Signal with ID "${id}" not found`);
    }
    return signal;
  }

  public async update(
    id: string,
    update_signal_dto: UpdateSignalDto,
  ): Promise<ISignal> {
    const existing_signal = await this.signal_model
      .findByIdAndUpdate(id, update_signal_dto, { new: true })
      .exec();

    if (!existing_signal) {
      throw new NotFoundException(`Signal with ID "${id}" not found`);
    }
    return existing_signal;
  }

  public async remove(id: string): Promise<ISignal> {
    const deleted_signal = await this.signal_model.findByIdAndDelete(id).exec();

    if (!deleted_signal) {
      throw new NotFoundException(`Signal with ID "${id}" not found`);
    }
    return deleted_signal;
  }
}
