import type { OtomePreview } from '../../../types/otomes.ts'

export async function getOtomes(
  filters: Record<string, string | null>,
  signal?: AbortSignal
): Promise<{ otomes: OtomePreview[]; pages: number }> {

  console.log(filters)

  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(filters)) {
    if (value) {
      params.set(key, value)
    }
  }

  const query = params.size > 0 ? `?${params.toString()}` : ''
  const res = await fetch(`/api/otomes${query}`, { signal })

  if (!res.ok) {
    throw new Error('No se pudieron obtener los otomes.')
  }

  return res.json() as Promise<{ otomes: OtomePreview[]; pages: number }>
}