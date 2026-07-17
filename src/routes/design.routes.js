import express from 'express';
import {
  getDesign,
  saveDesign,
  generateArchitecture,
  generateUIDesign
} from '../controllers/design.controller.js';

const router = express.Router();

router.get('/:workspaceId', getDesign);
router.post('/save', saveDesign);
router.post('/generate', generateArchitecture);
router.post('/generate-ui', generateUIDesign);

export default router;
