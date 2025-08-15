import { CreateSignalDto } from '../../presentation/dtos/create-signal.dto';
import { UpdateSignalDto } from '../../presentation/dtos/update-signal.dto';
import { ISignal } from './signal.interface';

export interface ISignalRepository {
  create(create_signal_dto: CreateSignalDto): Promise<ISignal>;
  find_by_id(id: string): Promise<ISignal | null>;
  find_all(): Promise<ISignal[]>;
  update(id: string, update_signal_dto: UpdateSignalDto): Promise<ISignal | null>;
  remove(id: string): Promise<ISignal | null>;
}
