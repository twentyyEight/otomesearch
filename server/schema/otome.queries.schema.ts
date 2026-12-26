import { z } from 'zod';
import languages from '../../json/languages.json' with { type: 'json' };

const languageIds = new Set(languages.map(language => language.id));

export const otomeQueriesSchema = z.object({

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
    .optional(),

  olang: z.string({ error: 'Invalid type' })
    .trim()
    .min(2, { error: 'Invalid format' })
    .max(7, { error: 'Invalid format' })
    .refine(value => languageIds.has(value), { error: 'Invalid format' })
    .optional(),

  tags: z
    .string()
    .regex(
      /^g\d{1,4}( g\d{1,4})?$/,
      "Formato inválido: use 'g1' o 'g1 g2', con 1 a 4 números por cada g"
    )
    .optional(),
});
