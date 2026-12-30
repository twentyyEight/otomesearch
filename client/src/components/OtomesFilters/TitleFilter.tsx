import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function TitleFilter() {

    const [searchParams, setSearchParams] = useSearchParams()
    const param = searchParams.get('title')

    const [title, setTitle] = useState<string>('')

    useEffect(() => {
        setTitle(param ? param : '')
    }, [param])

    function handleChange(value: string) {
        setTitle(value)
        if (!value) {
            setSearchParams((prev) => {

                const next = new URLSearchParams(prev); // conserva el resto
                next.delete('title')

                return next;
            });
        }
    }

    return (
        <input
            type="search"
            name="title"
            value={title}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Search by title..."
            aria-label="Search by Title"
        />
    )
}