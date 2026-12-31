import json from '../../../../json/languages.json'
import { useEffect, useState } from 'react'
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import { MenuItem } from '@mui/material';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import { useSearchParams } from 'react-router-dom'

import type { SelectChangeEvent } from "@mui/material/Select"

export default function LanguagesFilter({ name }: { name: string }) {

    const [searchParams] = useSearchParams()
    const param = searchParams.get(name)

    const [languages, setLanguages] = useState<string[]>([])

    useEffect(() => {
        setLanguages(param ? param.split(',') : [])
    }, [param])

    const handleChange = (e: SelectChangeEvent<string[]>) => {
        const { value } = e.target
        setLanguages(typeof value === 'string' ? value.split(',') : value)
    }

    return (
        <FormControl sx={{ width: 200 }}>
            <InputLabel id="olang-label">Original Language</InputLabel>
            <Select
                multiple
                name={name}
                value={languages}
                input={<OutlinedInput label="Original Language" />}
                renderValue={(selected) =>
                    <div className='flex space-x-2'>
                        {selected.map((id) => (
                            <img
                                key={id}
                                src={`/images/flags/${id}.png`}
                                alt={id}
                                width={24}
                                height={24}
                            />
                        ))}
                    </div>
                }
                onChange={handleChange}
                inputProps={{ form: 'otomes-filters' }}
            >
                {json.map(({ id, label }) => (
                    <MenuItem key={id} value={id}>
                        <Checkbox checked={languages.includes(id)} />
                        {label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    )
}