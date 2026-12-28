import languages from '../../../../json/languages.json'
import { useEffect, useState } from 'react'

export default function LanguagesFilter({ param, name }: { param: string; name: string }) {

    const [language, setLanguage] = useState(param)

    useEffect(() => {
        setLanguage(param)
    }, [param])

    return (
        <select
            name={name}
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
        >
            <option value="">All</option>
            {languages
                .filter(({ olang }) => name !== 'olang' || olang !== false)
                .map(({ id, label }) => (
                    <option key={id} value={id}>{label}</option>
                ))}
        </select>
    )
}