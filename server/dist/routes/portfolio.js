"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const portfolio_1 = require("../controllers/portfolio");
const router = (0, express_1.Router)();
router.get('/', portfolio_1.getPortfolioItems);
router.get('/:id', portfolio_1.getPortfolioItemById);
exports.default = router;
