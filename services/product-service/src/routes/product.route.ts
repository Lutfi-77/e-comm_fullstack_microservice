import { Router } from 'express';
import { getAllProduct } from '../controllers/product.controller';

const router: Router = Router();

router.get('/', getAllProduct);

export default router;
