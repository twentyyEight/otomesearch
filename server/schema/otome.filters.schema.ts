import { z } from 'zod';

export const otomeFiltersSchema = z.object({

  page: z.coerce.number({ error: 'Invalid type' })
    .int()
    .min(1)
    .max(68)
    .default(1),

  sort: z.string({ error: 'Invalid type' })
    .regex(/^(votecount|rating|title|release_date) (asc|desc)$/, { error: 'Invalid format' })
    .default("votecount desc"),

  title: z.string({ error: 'Invalid type' })
    .trim()
    .min(1, { error: 'Invalid format' })
    .default('')
});
