import { Response } from 'express';

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ApiResponseOptions<T> {
  res: Response;
  statusCode?: number;
  success?: boolean;
  message: string;
  data?: T;
  pagination?: PaginationMeta;
}

export function sendResponse<T>({
  res,
  statusCode = 200,
  success = true,
  message,
  data,
  pagination,
}: ApiResponseOptions<T>): void {
  const response: Record<string, unknown> = {
    success,
    message,
  };

  if (data !== undefined) {
    response.data = data;
  }

  if (pagination) {
    response.pagination = pagination;
  }

  res.status(statusCode).json(response);
}
