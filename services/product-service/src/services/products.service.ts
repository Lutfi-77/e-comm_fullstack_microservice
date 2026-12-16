import { get } from '../repositories/products.repository';

export const getAll = async () => {
  const products = await get();
  return products;
};
