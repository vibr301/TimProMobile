import express from 'express';
import { createMatch, getMatchesForEntreprise, getMatchesForClient } from '../controllers/matchesController.js';
import { authenticateToken } from '../middlewares/auth.js';

const router = express.Router();

router.post('/', authenticateToken, createMatch);
router.get('/entreprise', authenticateToken, getMatchesForEntreprise);
router.get('/client', authenticateToken, getMatchesForClient);

export default router;
