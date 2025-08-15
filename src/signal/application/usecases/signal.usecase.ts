import { Inject, Injectable } from '@nestjs/common';
import { ISignalRepository, ISignal } from '../../domain';
import { CreateSignalDto, UpdateSignalDto } from '../../presentation';

@Injectable()
export class SignalUsecase {
  constructor(
    @Inject('ISignalRepository')
    private readonly signal_repository: ISignalRepository,
  ) {}

  public async create(create_signal_dto: CreateSignalDto): Promise<ISignal> {
    return this.signal_repository.create(create_signal_dto);
  }

  public async find_all(): Promise<ISignal[]> {
    return this.signal_repository.find_all();
  }

  public async find_by_id(id: string): Promise<ISignal | null> {
    return this.signal_repository.find_by_id(id);
  }

  public async update(
    id: string,
    update_signal_dto: UpdateSignalDto,
  ): Promise<ISignal | null> {
    return this.signal_repository.update(id, update_signal_dto);
  }

  public async remove(id: string): Promise<ISignal | null> {
    return this.signal_repository.remove(id);
  }
}
