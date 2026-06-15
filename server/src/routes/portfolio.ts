import { Router } from 'express';
import { getPortfolioItems, getPortfolioItemById } from '../controllers/portfolio';

const router = Router();

router.get('/', getPortfolioItems);
router.get('/:id', getPortfolioItemById);

export default router;
