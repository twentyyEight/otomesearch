import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function OtomeTitleInput({ param }: { param: string }) {

    const [, setSearchParams] = useSearchParams()
    const [title, setTitle] = useState(param)

    useEffect(() => {
        setTitle(param)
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
            placeholder="Buscar por título"
            aria-label="Buscar por título"
        />
    )
}