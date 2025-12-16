import express from "express";
import * as AdminController from "../controllers/adminController.js";
import { authenticateToken, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// Admin auth (existants)
router.post('/register', AdminController.RegisterAdmin);
router.post('/login', AdminController.LoginAdmin);

// Panneau admin - protégé
router.get('/stats', authenticateToken, isAdmin, AdminController.getStats);
router.get('/users', authenticateToken, isAdmin, AdminController.listUsers);
router.get('/profiles', authenticateToken, isAdmin, AdminController.listProfiles);
router.get('/matches', authenticateToken, isAdmin, AdminController.listMatches);
router.delete('/users/:id', authenticateToken, isAdmin, AdminController.deleteUser);

export default router;
export { router };