import { Router } from 'express';
import { getOtomes } from '../controllers/otome.controller.ts';
import { validate } from '../middleware/validator.middleware.ts';
import { otomeQueriesSchema } from '../schema/otome.queries.schema.ts';

const router = Router();

router.get('/', validate(otomeQueriesSchema), getOtomes);

export default router;
