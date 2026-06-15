import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger';

const prisma = new PrismaClient();

export const getBlogPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, search } = req.query;

    const whereClause: any = { published: true };

    if (category && category !== 'ALL') {
      whereClause.category = { contains: String(category) }; // Case insensitive or standard contains
    }

    if (search) {
      whereClause.OR = [
        { title: { contains: String(search) } },
        { content: { contains: String(search) } },
      ];
    }

    const posts = await prisma.blogPost.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    res.json(posts);
  } catch (error) {
    logger.error('Error in getBlogPosts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getBlogPostBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const post = await prisma.blogPost.findUnique({
      where: { slug },
    });

    if (!post) {
      res.status(404).json({ error: 'Blog post not found' });
      return;
    }

    res.json(post);
  } catch (error) {
    logger.error('Error in getBlogPostBySlug:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
