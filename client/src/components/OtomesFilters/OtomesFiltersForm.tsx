import { type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import TitleFilter from "./TitleFilter"
import TagsFilter from "./TagsFilter"
import LanguagesFilter from './LanguagesFilter'

export default function OtomesFiltersForm() {

    const [, setSearchParams] = useSearchParams()

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {

        e.preventDefault()

        const form = new FormData(e.currentTarget)

        setSearchParams((prev) => {

            const next = new URLSearchParams(prev); // conserva el resto

            for (const key of new Set(form.keys())) {
                const value = form.getAll(key)
                    .filter((v): v is string => typeof v === 'string' && v !== '')
                    .join(',')

                if (value) next.set(key, value)
                else next.delete(key)
            }

            if (!form.has('tags')) next.delete('tags')

            return next
        });
    }

    return (
        <form id="otomes-filters" onSubmit={handleSubmit}>
            <TitleFilter />
            <LanguagesFilter name='olang' />
            <TagsFilter />
            <button type="submit">Filter</button>
        </form>
    )
}