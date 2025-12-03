import { HttpStatus } from '@nestjs/common';

export type ErrorResponse = {
  statusCode: HttpStatus;
  timestamp: string;
  path: string;
  message: string;
  validationErrors?: string[];
  stack?: string;
};
