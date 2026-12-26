import { Router } from 'express';
import { getTags, getTagById } from '../controllers/tags.controllers.ts';
import { validateTag } from '../middleware/tag.validator.middleware.ts';
import { tagSchema } from '../schemas/tag.schema.ts';

const router = Router();

router.get('/', getTags);
router.get('/:id', validateTag(tagSchema), getTagById)

export default router;
