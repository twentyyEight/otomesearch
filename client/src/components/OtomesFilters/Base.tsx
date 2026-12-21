import { useSearchParams } from 'react-router-dom'
import { type SubmitEvent } from 'react'
import OtomeTitleInput from './OtomeTitleInput.tsx'
import OriginalLanguagesOptions from './OriginalLanguagesOptions.tsx'

export default function OtomesFiltersBase() {

    const [searchParams, setSearchParams] = useSearchParams()

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {

        e.preventDefault()

        const data = new FormData(e.currentTarget)

        setSearchParams((prev) => {
            
            const next = new URLSearchParams(prev); // conserva el resto
            
            for (const [key, value] of data) {
                if (typeof value === 'string' && value) next.set(key, value);
                else next.delete(key);
            }

            next.set('page', '1')

            return next;
        });
    }

    return (
        <form onSubmit={handleSubmit}>
            <OtomeTitleInput param={searchParams.get('title') || ''} />
            <OriginalLanguagesOptions param={searchParams.get('olang') || ''} />
            <button type="submit">Buscar</button>
        </form>
    )
}