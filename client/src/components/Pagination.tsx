type PaginationProps = {
    pages: number 
    page: number 
    setPage: (page: number) => void
}

export default function Pagination({ pages, page, setPage }: PaginationProps) {
 
    const visiblePages = Array.from(
        { length: Math.min(3, pages) },
        (_, index) => Math.max(1, Math.min(page - 1, pages - 2)) + index
    )

    return (
        <nav aria-label="Paginación de tags" className="d-flex justify-content-center">
            <ul className="pagination">
                <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
                    <button
                        type="button"
                        className="page-link"
                        disabled={page <= 1}
                        onClick={() => setPage(page - 1)}
                        aria-label="Página anterior"
                    >
                        Anterior
                    </button>
                </li>

                {visiblePages.map(value => (
                    <li key={value} className={`page-item ${page === value ? 'active' : ''}`}>
                        <button
                            type="button"
                            className="page-link"
                            onClick={() => setPage(value)}
                            aria-current={page === value ? 'page' : undefined}
                        >
                            {value}
                        </button>
                    </li>
                ))}

                <li className={`page-item ${page >= pages ? 'disabled' : ''}`}>
                    <button
                        type="button"
                        className="page-link"
                        disabled={page >= pages}
                        onClick={() => setPage(page + 1)}
                        aria-label="Página siguiente"
                    >
                        Siguiente
                    </button>
                </li>
            </ul>
        </nav>
    )
}