import type { Request, Response } from 'express';
import type { OtomePreview } from '../../types/otomes.ts';
import Otome from '../models/otome.model.ts';
import { getPublicImageUrl } from '../services/supabase.ts';
import sortFilterConstructor from '../helpers/otomes.filters.ts';


export async function getOtomes(req: Request, res: Response): Promise<void> {

  try {
    const page = Number(req.query.page) || 1;
    const sort = sortFilterConstructor(req.query.sort)
    
    const documents = await Otome.find({}, { _id: 1, image: 1 })
      .sort(sort)
      .skip((page - 1) * 100)
      .limit(100)
      .lean();

    const otomes: OtomePreview[] = documents.map(({ _id, image }) => ({
      _id: _id.toString(),
      image: image ? getPublicImageUrl('covers', image) : null
    }));

    res.json(otomes);

  } catch (error) {

    console.error('Error al obtener los otomes:', error);

    res.status(500).json({
      status: 500,
      message: 'No se pudieron obtener los otomes.'
    });
  }
}
