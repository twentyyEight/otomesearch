import { z } from "zod";
import type { SortOrder } from "mongoose";
import { otomeQueriesSchema } from "../schemas/otome.queries.schema.ts";
import Tag from '../models/tag.model.ts'
import type { TagId } from '../../types/tags.ts'

type OtomeQuery = z.infer<typeof otomeQueriesSchema>;

function sortQuery(param: string): Record<string, SortOrder> {

    const [path, order] = param.split(" ") as [string, SortOrder];
    return { [path]: order };
};

function titleFilter(title: string): Record<string, unknown> {

    const regex = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return {
        $or: [
            {
                title: {
                    $regex: regex,
                    $options: 'i'
                }
            },
            {
                'alternative_titles.title': {
                    $regex: regex,
                    $options: 'i'
                }
            }
        ]
    };
}

export async function tagsFilter(param: string) {

    const ids = param.trim().split(/[,\s]+/) as TagId[] // string a array
    const length: number = ids.length

    try {
        const tags = await Promise.all(
            ids.map(id =>
                Tag.findOne({ id }, { _id: 0, otomes: 1 })
                    .lean<{ otomes: Array<{ id: TagId }> }>()
            )
        )

        const otomes = tags.flatMap(object => object?.otomes ?? [])

        const unique = new Set(otomes);

        for (const value of unique) {
            const count = otomes.filter(id => id === value).length;
            if (count !== length) unique.delete(value);
        }

        return { id: { $in: [...unique] } }

    } catch (error) {
        console.error('Error al buscar los tags:', error)
        return {}
    }
}

export async function queryBuilder(queries: OtomeQuery) {

    const page = Number(queries.page as number)
    const sort = sortQuery(queries.sort as string)

    const { title, olang, tags } = queries
    const filter = {
        ...title ? titleFilter(title) : {},
        ...olang ? { original_language: {  $in: olang.split(' ') } } : {},
        ...(tags ? await tagsFilter(tags) : {})
    } as {
        title: string
        olang: string
        tags: { id: { $in: TagId[] } }
    }

    return { page, sort, filter }
}