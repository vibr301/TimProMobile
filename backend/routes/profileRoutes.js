import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Config Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const dir = 'uploads/cvs';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

import { authenticateToken } from '../middlewares/auth.js';
import { upsertProfile, getProfile, listProfiles, uploadCV } from '../controllers/profilesController.js';

const router = express.Router();

router.post('/upload-cv', authenticateToken, upload.single('cv'), uploadCV);

router.post('/', authenticateToken, upsertProfile);
router.get('/:userId', authenticateToken, getProfile);
router.get('/', authenticateToken, listProfiles);

export default router;
