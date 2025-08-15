import { ISignal } from '../../domain/interfaces/signal.interface';
import { SignalResponseDto } from '../../presentation/dtos/signal-response.dto';

export class SignalMap {
  private readonly signal: ISignal | ISignal[];

  constructor(signal: ISignal | ISignal[]) {
    this.signal = signal;
  }

  public serialize(): SignalResponseDto | SignalResponseDto[] {
    if (Array.isArray(this.signal)) {
      return this.signal.map(this.transform);
    }
    return this.transform(this.signal);
  }

  private transform = (signal: ISignal): SignalResponseDto => {
    return {
      id: String(signal.id),
      deviceId: signal.deviceId,
      time: signal.time,
      dataLength: signal.dataLength,
      data: signal.data,
    };
  };
}
