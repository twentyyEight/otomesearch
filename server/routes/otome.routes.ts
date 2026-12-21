import { Router } from 'express';
import { getOtomes } from '../controllers/otome.controller.ts';
import { validate } from '../middleware/validator.middleware.ts';
import { otomeFiltersSchema } from '../schema/otome.filters.schema.ts';

const router = Router();

router.get('/', validate(otomeFiltersSchema), getOtomes);

export default router;
