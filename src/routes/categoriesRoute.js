import { Router } from 'express';
import { categoriesList, categoryDetail } from '../controllers/categoriesController.js';

const router = Router();

router.get('/categories', categoriesList);
router.get('/category/:id', categoryDetail);

export default router;
