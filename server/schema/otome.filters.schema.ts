import { z } from 'zod';

export const otomeFiltersSchema = z.object({

  page: z.coerce.number({ error: 'Invalid type' })
    .int()
    .min(1)
    .max(68)
    .optional(),

  sort: z.string({ error: 'Invalid type' })
    .regex(/^(votecount|average|title|release_date) (asc|desc)$/, { error: 'Invalid format' })
    .optional()
});
