import { useEffect, useState } from 'react'
import { getTags } from '../api/tags'
import type { Tag } from '../../../types/tags.ts'

export function useTags(page: number = 1, selectedTags: Tag[] = [], name = '') {

  const [tags, setTags] = useState<Tag[]>([])
  const [pages, setPages] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTags() {
      try {
        setLoading(true)
        setError(null)

        const data = await getTags(page, selectedTags, controller.signal, name)
        setTags(data.tags)
        setPages(data.pages)
      } catch (reason: unknown) {
        if (!controller.signal.aborted) {
          setError(reason instanceof Error ? reason : new Error(String(reason)))
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void fetchTags()

    return () => controller.abort()
  }, [page, name])

  return { tags, pages, loading, error }
}