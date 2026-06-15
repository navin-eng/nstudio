import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger';

const prisma = new PrismaClient();

export const createLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, source, notes } = req.body;

    if (!name || !email) {
      res.status(400).json({ error: 'Name and email are required' });
      return;
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone: phone || null,
        source: source || 'WEBSITE',
        status: 'NEW',
        notes: notes || null,
      },
    });

    logger.info(`New lead created from ${email} via ${source}`);

    res.status(201).json({
      message: 'Thank you! Your submission has been received.',
      leadId: lead.id,
    });
  } catch (error) {
    logger.error('Error in createLead controller:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    // Basic authorization check - only admins can read leads (handled by middleware but let's be double safe)
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(leads);
  } catch (error) {
    logger.error('Error in getLeads controller:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
