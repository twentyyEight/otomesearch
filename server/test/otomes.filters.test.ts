import { describe, expect, test } from '@jest/globals';

import sortFilterConstructor from '../helpers/otomes.filters';

describe('sortFilterConstructor', () => {
    
    test.each([
        undefined,
        null,
        42,
        {},
        [],
    ])('usa votecount descendente para una entrada que no es texto: %p', (value) => {
        expect(sortFilterConstructor(value)).toEqual({ votecount: -1 });
    });

    test.each([
        ['name asc', { name: 1 }],
        ['release_date desc', { release_date: -1 }],
    ])('crea un filtro de ordenamiento desde %s', (value, expected) => {
        expect(sortFilterConstructor(value)).toEqual(expected);
    });

    test.each([
        '',
        'name',
        '+asc',
        'name+ascending',
    ])('usa votecount descendente para una entrada inválida: %p', (value) => {
        expect(sortFilterConstructor(value)).toEqual({ votecount: -1 });
    });
});