export interface RequestOptions {
  params?: Record<string | number, any>
  data?: any
  headers?: Record<string, string>
  signal?: AbortSignal
}

export interface ApiError extends Error {
  status?: number
  body?: any
}
