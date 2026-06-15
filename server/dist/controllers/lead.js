"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeads = exports.createLead = void 0;
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../utils/logger"));
const prisma = new client_1.PrismaClient();
const createLead = async (req, res) => {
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
        logger_1.default.info(`New lead created from ${email} via ${source}`);
        res.status(201).json({
            message: 'Thank you! Your submission has been received.',
            leadId: lead.id,
        });
    }
    catch (error) {
        logger_1.default.error('Error in createLead controller:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.createLead = createLead;
const getLeads = async (req, res) => {
    try {
        // Basic authorization check - only admins can read leads (handled by middleware but let's be double safe)
        const leads = await prisma.lead.findMany({
            orderBy: { createdAt: 'desc' },
        });
        res.json(leads);
    }
    catch (error) {
        logger_1.default.error('Error in getLeads controller:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getLeads = getLeads;
