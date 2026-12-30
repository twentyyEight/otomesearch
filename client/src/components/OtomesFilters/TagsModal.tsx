import { useState, type Dispatch, type SetStateAction } from 'react'
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import CloseIcon from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton'
import { useTags } from '../../hooks/useTags.tsx'
import Checkbox from '@mui/material/Checkbox';
import type { Tag, TagId } from "../../../../types/tags";
import { Pagination } from '@mui/material';

type TagsModalProps = {
    open: boolean
    close: () => void
    selectedTags: Tag[]
    setSelectedTags: Dispatch<SetStateAction<Tag[]>>
}

export default function TagsModal({ open, close, selectedTags, setSelectedTags }: TagsModalProps) {

    const [page, setPage] = useState<number>(1)

    const { tags, pages, loading, error } = useTags(page, selectedTags)

    function handleChange(tag: Tag, checked: boolean): void {

        setSelectedTags(current => {
            if (checked) {
                return current.some(({ id }: { id: TagId }) => id === tag.id)
                    ? current : [...current, tag]
            }

            return current.filter(({ id }) => id !== tag.id)
        })
    }

    console.log(selectedTags)

    return (
        <Dialog open={open} onClose={close} keepMounted disablePortal>

            <div className='flex justify-between'>
                <DialogTitle>Tags</DialogTitle>

                <DialogActions>
                    <IconButton onClick={close} aria-label="Close Tags Modal" sx={{ color: 'black' }}>
                        <CloseIcon />
                    </IconButton>
                </DialogActions>
            </div>

            <DialogContent>
                {loading && <p>Loading...</p>}
                {error && <p>{error.message}</p>}


                {!loading && !error && (
                    <>
                        <ul className='list-none'>
                            {tags.map((tag) => (
                                <li key={tag._id} value={tag.id}>
                                    <Checkbox
                                        name='tags'
                                        color='secondary'
                                        value={tag.id}
                                        checked={selectedTags.some(selectedTag => selectedTag.id === tag.id)}
                                        onChange={(e) => handleChange(tag, e.target.checked)}
                                    />
                                    {tag.name}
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