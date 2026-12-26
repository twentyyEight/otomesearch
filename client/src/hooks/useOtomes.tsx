import { useEffect, useState } from 'react'
import { useSearchParams } from "react-router-dom";
import { getOtomes } from '../api/otomes.ts'
import type { OtomePreview } from '../../../types/otomes.ts'

export function useOtomes() {

  const [searchParams] = useSearchParams();
  const [otomes, setOtomes] = useState<OtomePreview[]>([])
  const [pages, setPages] = useState<number>(0)
  const [loading, setLoading] = useState<Boolean>(true)
  const [error, setError] = useState<Error | null>(null)

  const page = searchParams.get("page");
  const sort = searchParams.get("sort");
  const title = searchParams.get("title");
  const olang = searchParams.get("olang");
  const tags = searchParams.get("tags");

  useEffect(() => {
    const controller = new AbortController()

    async function fetchOtomes() {
      try {
        const data = await getOtomes({ page, sort, title, olang, tags }, controller.signal)
        setOtomes(data.otomes)
        setPages(data.pages)
      } catch (reason: unknown) {
        if (!controller.signal.aborted) {
          setError(reason instanceof Error ? reason : new Error(String(reason)))
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void fetchOtomes()

    return () => controller.abort()
  }, [page, sort, title, olang, tags])

  return { otomes, pages, loading, error }
}