import { useSearchParams } from 'react-router-dom'
import { type SubmitEvent } from 'react'
import TitleFilter from './TitleFilter.tsx'
import LanguagesFilter from './LanguagesFilter.tsx'
import TagsFilter from './TagsFilter.tsx'

export default function OtomesFiltersForm() {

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
            <TitleFilter param={searchParams.get('title') || ''} />
            <LanguagesFilter param={searchParams.get('olang') || ''} name='olang' />
            <TagsFilter />
            <LanguagesFilter param={searchParams.get('alang') || ''} name='alang' />
            <button type="submit">Buscar</button>
        </form>
    )
}