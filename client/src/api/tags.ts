import type { Tag } from '../../../types/tags.ts'

export async function getTags(page = 1, selectedTags: Tag[] = [], signal?: AbortSignal, name = ''): Promise<{ tags: Tag[]; pages: number }> {

  const params = new URLSearchParams({ page: String(page) })

  if (selectedTags.length > 0) {
    params.set('tags', selectedTags.map((tag: Tag) => tag.id).join(' '))
  }

  if (name) {
    params.set('name', name)
  }

  const res = await fetch(`/api/tags?${params}`, { signal })

  if (!res.ok) {
    throw new Error('No se pudieron obtener los tags.')
  }

  return res.json() as Promise<{ tags: Tag[]; pages: number }>
}

export async function getTagById(id: string, signal?: AbortSignal): Promise<Tag> {

  const res = await fetch(`/api/tags/${id}`, { signal })

  if (!res.ok) {
    throw new Error('No se pudo obtener el tag.')
  }

  return res.json() as Promise<Tag>
}