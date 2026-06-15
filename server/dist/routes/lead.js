"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const lead_1 = require("../controllers/lead");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Public submission
router.post('/', lead_1.createLead);
// Protected retrieval (Admin & Super Admin only)
router.get('/', auth_1.verifyToken, (0, auth_1.requireRole)(['ADMIN', 'SUPER_ADMIN']), lead_1.getLeads);
exports.default = router;
