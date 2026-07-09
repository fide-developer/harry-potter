import type { FC } from "react";
import type { QueryPagination } from "../../interfaces/react-query-responses";
import { useSearchParams } from "react-router";


const usePaginationParams = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    
    const handleNavigation = (targetPage: number) => (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        event.preventDefault()

        const newURLParams = new URLSearchParams(searchParams)
        newURLParams.set('page', targetPage.toString())

        setSearchParams(newURLParams)
    }

    return handleNavigation
}

const Pagination:FC<QueryPagination> = ({currentPage, lastPage, nextPage, prevPage}) => {
    const handleNavigation = usePaginationParams()

    if (!prevPage && !nextPage) return null

    return (
        <nav>
            <span>Pages: {currentPage}/{lastPage}</span>
            <button disabled={!prevPage} onClick={handleNavigation(prevPage)}>Prev</button>
            <button disabled={!nextPage} onClick={handleNavigation(nextPage)}>Next</button>
        </nav>
    )
}

export default Pagination