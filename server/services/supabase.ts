import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY deben estar configuradas.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

export function getPublicImageUrl(bucket: string, imagePath: string): string {
  if (!bucket.trim()) {
    throw new Error('El nombre del bucket no puede estar vacío.');
  }

  if (!imagePath.trim()) {
    throw new Error('La ruta de la imagen no puede estar vacía.');
  }

  return supabase.storage.from(bucket).getPublicUrl(imagePath).data.publicUrl;
}