import { useState } from "react"
import TagsModal from "./TagsModal"
import type { Tag } from "../../../../types/tags"

export default function TagsBase() {

    const [selectedTags, setSelectedTags] = useState<Tag[]>([])

    return (
        <>
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#tagsModal">
                Tags
            </button>
            <div>
                {selectedTags.length > 0 && (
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