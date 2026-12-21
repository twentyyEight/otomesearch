import languages from '../../../../json/languages.json'
import { useEffect, useState } from 'react'

export default function OriginalLanguagesOptions({ param }: { param: string }) {

    const [language, setLanguage] = useState(param)

    useEffect(() => {
        setLanguage(param)
    }, [param])

    return (
        <select
            name="olang"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
        >
            <option value="">All</option>
            {languages.map(({ id, label }) => (
                <option key={id} value={id}>{label}</option>
            ))}
        </select>
    )
}