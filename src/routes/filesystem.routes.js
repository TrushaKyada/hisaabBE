import express from 'express';
import { writeFileToDisk, listDirectories } from '../controllers/filesystem.controller.js';

const router = express.Router();

// Route: Save file contents to local path
router.post('/write', writeFileToDisk);

// Route: Safe workspace folder listing explorer
router.get('/list-directories', listDirectories);

export default router;
