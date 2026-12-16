import type { Contract } from '../prisma/contract';
import type {
  CreateInput,
  MutationUpdateInput,
} from '@prisma/orm-postgres/orm-client';

export type ProductCreate = CreateInput<Contract, 'Product'>;
export type ProductUpdate = MutationUpdateInput<Contract, 'Product'>;

// export interface productCreate {
//   storeId: string;
//   categoryId: string;
//   name: string;
//   slug: string;
//   description: string;
//   price: number;
//   stock: number;
//   sku: string;
//   lowStockThreshold: number;
//   ratingCache: number;
//   totalReviews: number;
//   status?: 'ACTIVE' | 'INACTIVE' | 'DRAFT' | 'ARCHIVED';
// }
