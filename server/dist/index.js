"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const auth_1 = __importDefault(require("./routes/auth"));
const portfolio_1 = __importDefault(require("./routes/portfolio"));
const blog_1 = __importDefault(require("./routes/blog"));
const lead_1 = __importDefault(require("./routes/lead"));
const logger_1 = __importDefault(require("./utils/logger"));
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
// Middlewares
app.use((0, cors_1.default)({
    origin: CLIENT_URL,
    credentials: true,
}));
app.use(express_1.default.json());
// Request logging middleware
app.use((req, res, next) => {
    logger_1.default.info(`${req.method} ${req.url}`);
    next();
});
// API Routes
app.use('/api/auth', auth_1.default);
app.use('/api/portfolio', portfolio_1.default);
app.use('/api/blog', blog_1.default);
app.use('/api/leads', lead_1.default);
// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date() });
});
// Global Error Handler
app.use((err, req, res, next) => {
    logger_1.default.error('Unhandled server error:', err);
    res.status(500).json({ error: 'Internal server error occurred.' });
});
// Start Server
app.listen(PORT, () => {
    logger_1.default.info(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
