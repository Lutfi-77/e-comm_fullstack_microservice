import { Request, Response } from 'express';
import { getAll } from '../services/products.service';

export const getAllProduct = async (req: Request, res: Response) => {
  const products = await getAll();
  return res.status(200).json({
    success: true,
    message: 'Product retrieved successfully',
    data: products,
  });
};
