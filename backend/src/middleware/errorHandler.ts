import { NextFunction, Request, Response } from 'express';

// Centralized error handler to avoid leaking internals
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // eslint-disable-next-line no-console
  console.error(err);

  const status = 500;
  const message = 'Internal server error';

  res.status(status).json({ message });
}

