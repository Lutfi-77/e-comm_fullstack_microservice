import { type Request, type Response, type NextFunction } from 'express';
import { AppError } from './AppError';
import { ZodError } from 'zod';

const ErrorHandler = function (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      success: false,
      message: err.message,
      errors: err.errors,
    });
  } else if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: err.issues,
    });
  }
  return res.status(500).json({
    success: false,
    message: 'Something Error',
    errors: err.message,
  });
};

export default ErrorHandler;
