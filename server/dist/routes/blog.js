"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const blog_1 = require("../controllers/blog");
const router = (0, express_1.Router)();
router.get('/', blog_1.getBlogPosts);
router.get('/:slug', blog_1.getBlogPostBySlug);
exports.default = router;
