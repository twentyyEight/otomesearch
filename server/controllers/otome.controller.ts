import type { Request, Response } from 'express';
import type { OtomePreview } from '../../types/otomes.ts';
import Otome from '../models/otome.model.ts';
import { getPublicImageUrl } from '../services/supabase.ts';
import {
  titleFilterConstructor
} from '../helpers/otomes.filters.ts';

export async function getOtomes(_req: Request, res: Response): Promise<void> {

  type Path = 'title' | 'rating' | 'votecount' | 'release_date'
  type Order = 'asc' | 'desc'

  try {

    const { page, sort, title, olang } = res.locals.filters as {
      page: number
      sort: string
      title: string
      olang: string
    };

    const [path, order] = sort.split(' ') as [Path, Order]

    const query = {
      ...(title ? titleFilterConstructor(title) : {}),
      ...(olang ? { original_language: olang } : {})
    };

    const [documents, total] = await Promise.all([
      Otome.find(query, { _id: 1, image: 1 })
        .sort({ [path]: order })
        .skip((page - 1) * 100)
        .limit(100)
        .lean(),

      Otome.countDocuments(query)
    ]);

    const otomes: OtomePreview[] = documents.map(({ _id, image }) => ({
      _id: _id.toString(),
      image: image ? getPublicImageUrl('covers', image) : null
    }));

    res.json({
      otomes,
      pages: Math.ceil(total / 100)
    });

  } catch (error) {

    console.error('Error al obtener los otomes:', error);

    res.status(500).json({
      status: 500,
      message: 'No se pudieron obtener los otomes.'
    });
  }
}
