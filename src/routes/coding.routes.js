import express from 'express';
import {
  generateFigmaToCode
} from '../controllers/coding.controller.js';

const router = express.Router();

router.post('/figma-to-code', generateFigmaToCode);

export default router;
