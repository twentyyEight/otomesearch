import { useSearchParams } from 'react-router-dom'
import { type SubmitEvent } from 'react'
import OtomeTitleInput from './OtomeTitleInput.tsx'
import OriginalLanguagesOptions from './OriginalLanguagesOptions.tsx'
import TagsBase from './TagsBase.tsx'

export default function OtomesFiltersBase() {

    const [searchParams, setSearchParams] = useSearchParams()

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {

        e.preventDefault()

        const form = new FormData(e.currentTarget)
        const tags = form.getAll('tags')

        setSearchParams((prev) => {
            
            const next = new URLSearchParams(prev); // conserva el resto
            
            for (const [key, value] of form) {
                if (key === 'tags') continue
                if (typeof value === 'string' && value) next.set(key, value);
                else next.delete(key);
            }

            if (tags.length > 0) next.set('tags', tags.join(' '))
            else next.delete('tags')

            return next;
        });
    }

    return (
        <form onSubmit={handleSubmit}>
            <OtomeTitleInput param={searchParams.get('title') || ''} />
            <OriginalLanguagesOptions param={searchParams.get('olang') || ''} />
            <TagsBase />
            <button type="submit">Buscar</button>
        </form>
    )
}