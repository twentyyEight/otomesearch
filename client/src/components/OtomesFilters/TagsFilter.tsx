import { useState, useEffect } from "react";
import TagsModal from "./TagsModal";
import Chip from '@mui/material/Chip';
import type { Tag, TagId } from "../../../../types/tags";
import { useSelectedTags } from "../../hooks/useSelectedTags";

export default function TagsFilter() {

    const { tags, loading } = useSelectedTags()

    const [open, setOpen] = useState<boolean>(false)
    const [selectedTags, setSelectedTags] = useState<Tag[]>([])

    useEffect(() => {
        setSelectedTags(tags)
    }, [tags])

    const handleDelete = (id: TagId) => {
        setSelectedTags(current => current.filter(tag => tag.id !== id))
    }

    return (
        <div>
            <button
                type="button"
                onClick={(e) => {
                    e.currentTarget.blur()
                    setOpen(true)
                }}>
                Add tags
            </button>

            <div>
                {loading && <p>Loading tags...</p>}
                {!loading && tags.length > 0 && selectedTags.map((tag) => (
                    <Chip
                        label={tag.name}
                        onDelete={() => handleDelete(tag.id)}
                    />
                ))}
            </div>

            <TagsModal
                open={open}
                close={() => setOpen(false)}
                selectedTags={selectedTags}
                setSelectedTags={setSelectedTags} />
        </div>
    )
}