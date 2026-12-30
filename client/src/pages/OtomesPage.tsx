import { useSearchParams } from 'react-router-dom'
import { useOtomes } from '../hooks/useOtomes.tsx'
import OtomesFiltersForm from '../components/OtomesFilters/OtomesFiltersForm.tsx'
import { Pagination } from '@mui/material';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Masonry from '@mui/lab/Masonry'

export default function OtomesPage() {

    const { otomes, pages, loading, error } = useOtomes()

    const [searchParams, setSearchParams] = useSearchParams()
    const page = Number(searchParams.get('page')) || 1
    const sort = searchParams.get('sort') || 'votecount desc'

    function setPage(value: number): void {
        const nextParams = new URLSearchParams(searchParams)
        nextParams.set('page', String(value))
        setSearchParams(nextParams)
    }

    if (loading) return <p>Cargando...</p>

    if (error) return <p>{error.message}</p>

    return (
        <div className='flex'>
            <OtomesFiltersForm />

            <div>
                <div className='flex xl:justify-end'>
                    <Pagination
                        count={pages}
                        page={page}
                        color='secondary'
                        onChange={(_, value) => setPage(value)}
                        siblingCount={1}
                        boundaryCount={0}
                        showFirstButton
                        showLastButton
                        hidePrevButton
                        hideNextButton
                    />

                    <FormControl>
                        <InputLabel id="sort-select-label">Sort</InputLabel>
                        <Select
                            labelId="sort-select-label"
                            id="sort-select"
                            value={sort}
                            label="Sort"
                            onChange={(e) => {
                                const nextParams = new URLSearchParams(searchParams)
                                nextParams.set('sort', e.target.value)
                                setSearchParams(nextParams)
                            }}
                        >
                            <MenuItem value="votecount desc">Most Popular</MenuItem>
                            <MenuItem value="votecount asc">Less Popular</MenuItem>
                            <MenuItem value="rating desc">Best Rating</MenuItem>
                            <MenuItem value="rating asc">Worst Rating</MenuItem>
                            <MenuItem value="title asc">A-Z</MenuItem>
                            <MenuItem value="title desc">Z-A</MenuItem>
                            <MenuItem value="release_date desc">Newer</MenuItem>
                            <MenuItem value="release_date asc">Older</MenuItem>
                        </Select>
                    </FormControl>
                </div>

                {/* <div className="grid xl:grid-cols-4 space-x-4">
                    {otomes.map(({ _id, image }) => (
                        image && <img key={_id} src={image} alt="" className="w-full rounded-lg" />
                    ))}
                </div> */}

                <Masonry columns={{ xs: 1, sm: 2, lg: 4 }} spacing={2}>
                    {otomes.map(({ _id, image }) => (
                        image && <img key={_id} src={image} alt="" className="w-full rounded-lg" />
                    ))}
                </Masonry>
            </div>
        </div>
    )
}