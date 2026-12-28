import { useState, type Dispatch, type SetStateAction } from 'react'
import { useTags } from '../../hooks/useTags.tsx'
import type { TagId, Tag } from '../../../../types/tags.ts'
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import { DialogActions, DialogContent, Pagination } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

type TagsModalProps = {
    selectedTags: Tag[]
    setSelectedTags: Dispatch<SetStateAction<Tag[]>>
    open: boolean
    close: () => void
}

function toggleTag(setSelectedTags: Dispatch<SetStateAction<Tag[]>>, tag: Tag, checked: boolean): void {

    setSelectedTags(current => {
        if (checked) {
            return current.some(({ id }: { id: TagId }) => id === tag.id)
                ? current : [...current, tag]
        }

        return current.filter(({ id }) => id !== tag.id)
    })
}

export default function TagsModal({ selectedTags, setSelectedTags, open, close }: TagsModalProps) {

    const [page, setPage] = useState<number>(1)
    const { tags, pages, loading, error } = useTags(page, selectedTags)

    return (
        <Dialog open={open} onClose={close} maxWidth="sm" fullWidth>
            <div className='flex justify-between'>
                <DialogTitle>Tags</DialogTitle>
                <DialogActions onClick={close}>
                    <CloseIcon
                        className='cursor-pointer'
                        sx={{ color: 'black' }} />
                </DialogActions>
            </div>
            <DialogContent>
                {loading && <p>Cargando...</p>}
                {error && <p>{error.message}</p>}

                {!loading && !error && (
                    <>
                        <ul className="list-unstyled">
                            {tags.map((tag) => (
                                <li key={tag._id}>
                                    <label className="d-flex align-items-center gap-2">
                                        <input
                                            type="checkbox"
                                            name="tags"
                                            value={tag.id}
                                            checked={selectedTags.some(selectedTag => selectedTag.id === tag.id)}
                                            onChange={e => toggleTag(setSelectedTags, tag, e.target.checked)}
                                        />
                                        {tag.name}
                                    </label>
                                </li>
                            ))}
                        </ul>
                        <Pagination
                            count={pages}
                            page={page}
                            color='secondary'
                            onChange={(_, value) => setPage(value)}
                            siblingCount={1}
                            boundaryCount={0}
                            showFirstButton
                            showLastButton
                            hidePrevButton
                            hideNextButton
                        />
                    </>
                )}
            </DialogContent>
        </Dialog>
    )
}