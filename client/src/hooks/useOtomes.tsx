import { useEffect, useState } from 'react'
import { useSearchParams } from "react-router-dom";
import { getOtomes } from '../api/otomes.ts'
import type { OtomePreview } from '../../../types/otomes.ts'

export function useOtomes() {

  const [searchParams] = useSearchParams();
  const [otomes, setOtomes] = useState<OtomePreview[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const page = searchParams.get("page") || "1";
  const sort = searchParams.get("sort") || "votecount desc";

  useEffect(() => {
    const controller = new AbortController()

    async function fetchOtomes() {
      try {
        const data = await getOtomes({ page, sort }, controller.signal)
        setOtomes(data)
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
  }, [page, sort])

  return { otomes, loading, error }
}