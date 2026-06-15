"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPortfolioItemById = exports.getPortfolioItems = void 0;
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../utils/logger"));
const prisma = new client_1.PrismaClient();
const getPortfolioItems = async (req, res) => {
    try {
        const { category, search } = req.query;
        const whereClause = {};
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
    }
    catch (error) {
        logger_1.default.error('Error in getPortfolioItems:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getPortfolioItems = getPortfolioItems;
const getPortfolioItemById = async (req, res) => {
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
    }
    catch (error) {
        logger_1.default.error('Error in getPortfolioItemById:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getPortfolioItemById = getPortfolioItemById;
