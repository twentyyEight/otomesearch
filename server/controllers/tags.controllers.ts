import type { Request, Response } from 'express'
import { type Types, isObjectIdOrHexString } from 'mongoose'
import TagModel from '../models/tag.model.ts'
import type { Tag } from '../../types/tags.ts'

interface TagDocument extends Omit<Tag, '_id'> {
    _id: Types.ObjectId
}

export async function getTags(req: Request, res: Response): Promise<void> {
    try {
        const page: number = Math.max(1, Number(req.query.page) || 1)
        const name = typeof req.query.name === 'string' ? req.query.name.trim() : ''
        const filter = name ? { name: { $regex: name, $options: 'i' } } : {}

        const [documents, total]: [TagDocument[], number] = await Promise.all([
            TagModel.find(filter, { _id: 1, id: 1, name: 1 })
                .sort({ name: 1 })
                .skip((page - 1) * 100)
                .limit(100)
                .lean<TagDocument[]>(),
            TagModel.countDocuments(filter)
        ])

        const tags: Tag[] = documents.map(({ _id, ...tag }) => ({
            ...tag,
            _id: _id.toString()
        }))

        res.json({ tags, pages: Math.ceil(total / 100) })

    } catch (error) {
        console.error('Error al obtener los tags:', error)

        res.status(500).json({
            status: 500,
            message: 'No se pudieron obtener los tags.'
        })
    }
}

export async function getTagById(req: Request, res: Response): Promise<void> {

    try {
        const id = req.params.id as string

        const isId = isObjectIdOrHexString(id);

        const filter = isId ? { _id: id } : { id };
        const projection = isId ? { _id: 1, id: 1, name: 1, description: 1 } : { _id: 1, id: 1, name: 1 };

        const document = await TagModel.findOne(filter, projection).lean<TagDocument>()

        if (!document) {
            res.status(404).json({ message: 'No existe el tag' })
            return
        }

        const tag: Tag = { ...document, _id: document._id.toString() }

        res.json(tag)

    } catch (error) {
        console.error('Error al obtener el tag:', error)

        res.status(500).json({ message: 'No se pudieron obtener los tags.' })
    }
}