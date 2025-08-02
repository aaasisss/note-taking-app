import { Request, Response, NextFunction } from "express";

export interface AppError extends Error {
  status?: number;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
};

export const internalError = (res: Response, error: unknown) =>
  res
    .status(500)
    .json({ message: error instanceof Error ? error.message : String(error) });

export const notFoundError = (res: Response, message: string) =>
  res.status(404).json({ message });
