export interface XRayDataPayload {
  data: [number, [number, number, number]][];
  time: number;
}

export interface XRayMessage {
  [deviceId: string]: XRayDataPayload;
}
