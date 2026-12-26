import { useEffect, useState } from "react"
import TagsModal from "./TagsModal"
import type { Tag } from "../../../../types/tags"
import { useSelectedTags } from "../../hooks/useSelectedTags"

export default function TagsBase() {

    const { tags, loading } = useSelectedTags()
    const [selectedTags, setSelectedTags] = useState<Tag[]>([])

    useEffect(() => {
        setSelectedTags(tags)
    }, [tags])

    return (
        <>
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#tagsModal">
                Tags
            </button>
            <div>
                {loading && <p>Loading tags...</p>}
                {selectedTags.length > 0 && !loading && (
                    <ul className="space-y-2">
                        {selectedTags.map(({ id, name }) => (
                            <li key={id}>{name}</li>
                        ))}
                    </ul>
                )}
            </div>
            <TagsModal
                selectedTags={selectedTags}
                setSelectedTags={setSelectedTags}
            />
        </>
    )
}