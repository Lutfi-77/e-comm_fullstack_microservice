import { ProductCreate } from '../interfaces/product.interfaces';
import { db } from '../prisma/db';

export const get = async () => {
  const products = await db.orm.public.Product.include('category')
    .include('images')
    .all();

  return products;
};

export const create = async (product: ProductCreate) => {
  const insert = await db.orm.public.Product.create(product);
  return insert;
};
