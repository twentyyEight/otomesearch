import { z } from 'zod';

export const tagSchema = z.object({
    id: z.union(
        [
            z.string().regex(/^g\d{1,4}( g\d{1,4})?$/),
            z.string().regex(/^[a-f\d]{24}$/i),
        ],
        { error: "Invalid tag format" }
    )
})