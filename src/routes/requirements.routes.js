import express from 'express';
import {
  generatePRD,
  generateUserStories,
  generateRoadmap,
  getWorkspacesList,
  getWorkspaceDetails
} from '../controllers/requirements.controller.js';

const router = express.Router();

// Workspace management endpoints
router.get('/workspaces', getWorkspacesList);
router.get('/workspaces/:id', getWorkspaceDetails);

// Specs generation endpoints
router.post('/prd', generatePRD);
router.post('/user-stories', generateUserStories);
router.post('/roadmap', generateRoadmap);

export default router;
