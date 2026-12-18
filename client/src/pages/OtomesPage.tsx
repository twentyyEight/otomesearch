import { Pagination } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { useOtomes } from '../hooks/useOtomes.tsx'

export default function OtomesPage() {
    const { otomes, loading, error } = useOtomes()
    const [searchParams, setSearchParams] = useSearchParams()
    const page = Number(searchParams.get('page')) || 1

    if (loading) return <p>Cargando...</p>

    if (error) return <p>{error.message}</p>

    return (
        <>
            <Pagination
                count={68}
                page={page}
                shape="rounded"
                siblingCount={0}
                onChange={(_event, value) => setSearchParams({ page: String(value) })}
                variant="outlined"
                color="secondary"
            />

            <div className="grid xl:grid-cols-4">
                {otomes.map(({ _id, image }) => (
                    image && <img key={_id} src={image} alt="" />
                ))}
            </div>
        </>
    )
}