import { useSearchParams } from 'react-router-dom'
import { useEffect, useState, type SubmitEvent } from 'react'

export default function OtomeTitleInput() {

    const [searchParams, setSearchParams] = useSearchParams()

    const param = searchParams.get('title') || ''
    const [title, setTitle] = useState(param)

    useEffect(() => {
        setTitle(param)
    }, [param])

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        updateTitleParam(title.trim())
    }

    function handleChange(value: string) {
        setTitle(value)
        if (!value) updateTitleParam('')
    }

    function updateTitleParam(value: string) {

        const nextParams = new URLSearchParams(searchParams)

        if (value) {
            nextParams.set('title', value)
        } else {
            nextParams.delete('title')
        }

        nextParams.set('page', '1')
        setSearchParams(nextParams)
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="search"
                value={title}
                onChange={(e) => handleChange(e.target.value)}
                placeholder="Buscar por título"
                aria-label="Buscar por título"
            />
        </form>
    )
}