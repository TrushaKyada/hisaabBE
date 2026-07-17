import { Router } from 'express';
const router = Router();

import { controller } from '../../controllers/index.js';

router.post('/login', controller.login);
router.post('/refresh-token', controller.refresh_token);
router.post('/forgot-password', controller.forgot_password);
// router.patch('/reset-password', controller.reset_password);
// router.post('/accept-invitation', controller.add_profile_details);
// router.get('/export-file/:token', controller.securrExportFile);
// router.post('/create-admin', controller.create_admin);

export default router;
