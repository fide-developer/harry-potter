import { useQuery } from "react-query"
import { getHarryPotterCharacter } from "../../fetch/character/get-harry-potter-character"
import { useSearchParams } from "react-router"
import type { HarryPotterCharacter } from "../../../interfaces/character"
import type { QueryResponse } from "../../../interfaces/react-query-responses"

export const useCharacterList = (): QueryResponse<HarryPotterCharacter[]> => {
    const [searchParams] = useSearchParams()
    const params = {
        search: searchParams.get('search'),
        page: Number(searchParams.get('page') ?? 1),
        size: Number(searchParams.get('page-size') ?? 7)
    }

    const {data, isFetching, isError} = useQuery({
        queryFn: () => getHarryPotterCharacter(params),
        queryKey: ['character_list', params.page, params.size, params.search]
    })


    return {
        data: data?.data ?? null,
        pagination: {
            currentPage: data?.meta.pagination.current,
            nextPage: data?.meta.pagination.next,
            lastPage: data?.meta.pagination.last,
            prevPage: data?.meta.pagination.prev,
            dataLength: data?.meta.pagination.records
        },
        isLoading: isFetching,
        isError
    }
}