import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { sendResponse } from '../utils/ApiResponse';

export const authController = {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.register(req.body);
      sendResponse({
        res,
        statusCode: 201,
        message: 'User registered successfully',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.login(req.body);
      sendResponse({
        res,
        message: 'Login successful',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.getMe(req.user!.id);
      sendResponse({
        res,
        message: 'User fetched successfully',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
};
