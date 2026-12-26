import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import { useTags } from '../../hooks/useTags.tsx'
import type { TagId, Tag } from '../../../../types/tags.ts'
import Pagination from '../Pagination.tsx'

type TagsModalProps = {
    selectedTags: Tag[]
    setSelectedTags: Dispatch<SetStateAction<Tag[]>>
}

export default function TagsModal({ selectedTags, setSelectedTags }: TagsModalProps) {

    const [page, setPage] = useState<number>(1)
    const { tags, pages, loading, error } = useTags(page, selectedTags)

    useEffect(() => {
        const modal = document.getElementById("tagsModal");
        const blur = () => (document.activeElement as HTMLElement | null)?.blur();

        modal?.addEventListener("hide.bs.modal", blur);
        return () => modal?.removeEventListener("hide.bs.modal", blur);
    }, []);

    function toggleTag(setSelectedTags: Dispatch<SetStateAction<Tag[]>>, tag: Tag, checked: boolean): void {

        setSelectedTags(current => {

            if (checked) {
                return current.some(({ id }: { id: TagId }) => id === tag.id)
                    ? current
                    : [...current, tag]
            }

            return current.filter(({ id }) => id !== tag.id)
        })
    }

    return (
        <div
            id="tagsModal"
            className="modal fade"
            tabIndex={-1}
            aria-labelledby="tags-modal-title"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h2 id="tags-modal-title" className="modal-title fs-5">Tags</h2>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Cerrar" />
                    </div>

                    <div className="modal-body">
                        {loading && <p>Cargando...</p>}
                        {error && <p>{error.message}</p>}

                        {!loading && !error && (
                            <ul className="list-unstyled">
                                {tags.map(({ _id, id, name }) => (
                                    <li key={_id}>
                                        <label className="d-flex align-items-center gap-2">
                                            <input
                                                type="checkbox"
                                                name="tags"
                                                value={id}
                                                checked={selectedTags.some(tag => tag.id === id)}
                                                onChange={event =>
                                                    toggleTag(setSelectedTags, { _id, id, name }, event.target.checked)
                                                }
                                            />
                                            {name}
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <Pagination pages={pages} page={page} setPage={setPage} />
                    </div>
                </div>
            </div>
        </div>
    )
}