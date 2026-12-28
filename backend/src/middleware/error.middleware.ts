import { Request, Response, NextFunction } from 'express';
import multer from 'multer';

// 404 Not Found Middleware
export const notFound = (req: Request, res: Response, _next: NextFunction): void => {
  res.status(404).json({
    success: false,
    message: `Resource not found - ${req.method} ${req.originalUrl}`,
  });
};

interface AppError extends Error {
  status?: number;
  code?: string;
  column?: string;
  constraint?: string;
}

// Global Error Handler
export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // err.status is set by body-parser (400/413) and the upload file filter
  let statusCode = err.status ?? (res.statusCode === 200 ? 500 : res.statusCode);
  let message = err.message || 'Internal Server Error';

  // Handle Multer errors
  if (err instanceof multer.MulterError) {
    statusCode = 400;
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'File size is too large. Maximum allowed size is 5MB.';
    } else {
      message = `File upload error: ${err.message}`;
    }
  }

  // PostgreSQL error codes: https://www.postgresql.org/docs/current/errcodes-appendix.html
  if (err.code === '22P02' && message.includes('uuid')) {
    statusCode = 404;
    message = 'Resource not found. Invalid ID format.';
  } else if (err.code === '23505') {
    statusCode = 400;
    message = `Duplicate value for ${err.constraint ?? 'a unique field'}. It must be unique.`;
  } else if (err.code === '23502') {
    statusCode = 400;
    message = `${err.column ?? 'A required field'} is required.`;
  } else if (err.code === '23514' || err.code?.startsWith('22')) {
    statusCode = 400;
    message = 'One of the values is not allowed.';
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Authorization denied.';
  }

  // Don't expose internal error text to the public in production
  if (statusCode >= 500 && process.env.NODE_ENV === 'production') {
    console.error('[Error]', err.message);
    message = 'Internal Server Error';
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
