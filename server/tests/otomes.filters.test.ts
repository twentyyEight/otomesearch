import 'dotenv/config';

import { beforeAll, describe, expect, test } from '@jest/globals';
import { Types } from 'mongoose';
import connectDB from '../db.ts';
import { queryBuilder, tagsFilter } from '../helpers/otomes.queries.ts';

beforeAll(async () => {
    await connectDB();
});

describe('Filtro para los tags', () => {

    test('retorna los otomes de g42', async () => {
        const result = await tagsFilter('g42');

        expect(result).toEqual({ id: { $in: ["v51422"] }});
    });

    test('retorna los otomes de g14 y g33 en un mismo array', async () => {
        const result = await tagsFilter('g14 g33');

        expect(result).toEqual({ id: { $in: [] }});
    });

    test('queryBuilder espera el resultado de tagsFilter', async () => {
        const result = await queryBuilder({
            page: 1,
            sort: 'votecount desc',
            tags: 'g42'
        });

        expect(result.filter).toEqual({ id: { $in: ["v51422"] }});
    });
})