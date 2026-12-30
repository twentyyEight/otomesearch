import { useEffect, useState } from 'react'
import { useSearchParams } from "react-router-dom";
import { getTagById } from '../api/tags';
import type { Tag } from '../../../types/tags';

export function useSelectedTags() {

    const [tags, setTags] = useState<Tag[]>([])
    const [loading, setLoading] = useState<Boolean>(true)
    const [searchParams] = useSearchParams()
    const param = searchParams.get("tags")

    useEffect(() => {

        if (!param) {
            setLoading(false)
            return
        }

        const controller = new AbortController();

        const ids = param.split(/[,\s]+/).filter(Boolean)

        async function fetchTags() {
            try {
                const res = await Promise.all(ids.map((id) => getTagById(id, controller.signal)))
                if (!controller.signal.aborted) setTags(res);
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error(error);
                    setTags([])
                }
            } finally {
                setLoading(false)
            }
        }

        fetchTags();

    }, [param])

    return { loading, tags }

}