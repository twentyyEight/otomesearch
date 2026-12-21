import { Pagination } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { useOtomes } from '../hooks/useOtomes.tsx'

export default function OtomesPage() {
    const { otomes, loading, error } = useOtomes()

    const [searchParams, setSearchParams] = useSearchParams()
    const page = Number(searchParams.get('page')) || 1
    const sort = searchParams.get('sort') || 'votecount desc'

    console.log(sort)

    if (loading) return <p>Cargando...</p>

    if (error) return <p>{error.message}</p>

    return (
        <>
            <div>
                <Pagination
                    count={68}
                    page={page}
                    shape="rounded"
                    siblingCount={0}
                    onChange={(_event, value) => setSearchParams({ page: String(value), sort })}
                    variant="outlined"
                    color="secondary"
                />

                <select
                    value={sort}
                    onChange={(e) => setSearchParams({ page: '1', sort: e.target.value })}
                >
                    <option defaultChecked value="votecount desc">Most Popular</option>
                    <option value="votecount asc">Less Popular</option>
                    <option value="average desc">Best Rating</option>
                    <option value="average asc">Worst Rating</option>
                    <option value="title asc">A-Z</option>
                    <option value="title desc">Z-A</option>
                    <option value="release_date desc">Newer</option>
                    <option value="release_date asc">Older</option>
                </select>
            </div>

            <div className="xl:columns-4 space-y-4">
                {otomes.map(({ _id, image }) => (
                    image && <img key={_id} src={image} alt="" className="w-full rounded-lg" />
                ))}
            </div>
        </>
    )
}