import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger';

const prisma = new PrismaClient();

export const getPortfolioItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, search } = req.query;

    const whereClause: any = {};

    if (category && category !== 'ALL') {
      whereClause.category = String(category);
    }

    if (search) {
      whereClause.OR = [
        { title: { contains: String(search) } },
        { description: { contains: String(search) } },
      ];
    }

    const items = await prisma.portfolioItem.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    res.json(items);
  } catch (error) {
    logger.error('Error in getPortfolioItems:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getPortfolioItemById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const item = await prisma.portfolioItem.findUnique({
      where: { id },
    });

    if (!item) {
      res.status(404).json({ error: 'Portfolio item not found' });
      return;
    }

    res.json(item);
  } catch (error) {
    logger.error('Error in getPortfolioItemById:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
