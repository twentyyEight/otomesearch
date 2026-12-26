import type { Request, Response } from 'express';
import type { OtomePreview } from '../../types/otomes.ts';
import Otome from '../models/otome.model.ts';
import { getPublicImageUrl } from '../services/supabase.ts';
import { queryBuilder } from '../helpers/otomes.queries.ts';

export async function getOtomes(_req: Request, res: Response): Promise<void> {

  try {

    const { page, sort, filter } = await queryBuilder(res.locals.queries)

    const [documents, total] = await Promise.all([
      Otome.find(filter, { _id: 1, id: 1, image: 1 })
        .sort(sort)
        .skip((page - 1) * 100)
        .limit(100)
        .lean(),

      Otome.countDocuments(filter)
    ]);

    const otomes: OtomePreview[] = documents.map(({ _id, image }) => ({
      _id: _id.toString(),
      image: image ? getPublicImageUrl('covers', image) : null
    }));

    res.json({ otomes, pages: Math.ceil(total / 100) });

  } catch (error) {

    console.error('Error al obtener los otomes:', error);

    res.status(500).json({
      status: 500,
      message: 'No se pudieron obtener los otomes.'
    });
  }
}
