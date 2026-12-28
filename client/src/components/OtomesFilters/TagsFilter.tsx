import { useEffect, useState } from "react"
import TagsModal from "./TagsModal"
import type { Tag } from "../../../../types/tags"
import { useSelectedTags } from "../../hooks/useSelectedTags"

export default function TagsFilter() {

    const [open, setOpen] = useState<boolean>(false)

    const { tags, loading } = useSelectedTags()
    const [selectedTags, setSelectedTags] = useState<Tag[]>([])

    useEffect(() => {
        setSelectedTags(tags)
    }, [tags])


    return (
        <>
            <button onClick={() => setOpen(true)}>Tags</button>
            <div>
                {loading && <p>Loading tags...</p>}
                {selectedTags.length > 0 && !loading && (
                    <ul className="space-y-2">
                        {selectedTags.map(({ id, name }) => (
                            <li key={id}>
                                <span>{name}</span>
                                <button
                                    type="button"
                                    aria-label={`Eliminar ${name}`}
                                    onClick={() => setSelectedTags(current => current.filter(tag => tag.id !== id))}
                                >
                                    X
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <TagsModal
                selectedTags={selectedTags}
                setSelectedTags={setSelectedTags}
                open={open}
                close={() => setOpen(false)}
            />
        </>
    )
}