import { Router } from 'express';
const router = Router();

import auth_routes from './auth.route.js';
import { check_validation } from '../../helpers/validate_request.js';

router.use('/auth', check_validation, auth_routes);

export default router;
