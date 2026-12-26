import { Router } from 'express';
import { getTags } from '../controllers/tags.controllers.ts';

const router = Router();

router.get('/', getTags);

export default router;
