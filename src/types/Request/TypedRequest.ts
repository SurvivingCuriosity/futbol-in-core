export interface TypedRequest<TBody> extends Request {
  json(): Promise<TBody>;
}

export type ApiErrorPayload =
  | string
  | { field: string; message: string }[]
  | Record<string, unknown>;

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T | null;
  error?: ApiErrorPayload;
}