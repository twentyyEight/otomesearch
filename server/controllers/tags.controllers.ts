import type { Request, Response } from 'express'
import type { Types } from 'mongoose'
import TagModel from '../models/tag.model.ts'
import type { Tag } from '../../types/tags.ts'

interface TagDocument extends Omit<Tag, '_id'> {
    _id: Types.ObjectId
}

export async function getTags(req: Request, res: Response): Promise<void> {
    try {
        const page: number = Math.max(1, Number(req.query.page) || 1)

        const [documents, total]: [TagDocument[], number] = await Promise.all([
            TagModel.find({}, { _id: 1, id: 1, name: 1 })
                .sort({ name: 1 })
                .skip((page - 1) * 100)
                .limit(100)
                .lean<TagDocument[]>(),
            TagModel.countDocuments()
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