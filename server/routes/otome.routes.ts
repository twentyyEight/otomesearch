import { Router } from 'express';
import { getOtomes } from '../controllers/otome.controller.ts';

const router = Router();

router.get('/', getOtomes);

export default router;
