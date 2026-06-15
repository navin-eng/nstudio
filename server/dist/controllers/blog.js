"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBlogPostBySlug = exports.getBlogPosts = void 0;
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../utils/logger"));
const prisma = new client_1.PrismaClient();
const getBlogPosts = async (req, res) => {
    try {
        const { category, search } = req.query;
        const whereClause = { published: true };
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
    }
    catch (error) {
        logger_1.default.error('Error in getBlogPosts:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getBlogPosts = getBlogPosts;
const getBlogPostBySlug = async (req, res) => {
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
    }
    catch (error) {
        logger_1.default.error('Error in getBlogPostBySlug:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getBlogPostBySlug = getBlogPostBySlug;
