import { useSearchParams } from 'react-router-dom'
import { useOtomes } from '../hooks/useOtomes.tsx'
import OtomesFiltersBase from '../components/OtomesFilters/Base.tsx'
import Pagination from '../components/Pagination.tsx'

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
            <OtomesFiltersBase />

            <div>
                <div className='flex xl:justify-end'>

                    <Pagination pages={pages} page={page} setPage={setPage} />

                    <select
                        value={sort}
                        onChange={(event) => {
                            const nextParams = new URLSearchParams(searchParams)
                            nextParams.set('page', '1')
                            nextParams.set('sort', event.target.value)
                            setSearchParams(nextParams)
                        }}
                    >
                        <option defaultChecked value="votecount desc">Most Popular</option>
                        <option value="votecount asc">Less Popular</option>
                        <option value="rating desc">Best Rating</option>
                        <option value="rating asc">Worst Rating</option>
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
            </div>
        </div>
    )
}