import queryString from "query-string"
import type { ApiResponses, PaginationFilters } from "../../../interfaces/api-responses"
import type { HarryPotterCharacter } from "../../../interfaces/character"



type CharacterFilters = {search?: string} & PaginationFilters

// the API didn't support combined filter using OR, so the search will only search by name
const mapFilters = (filters: CharacterFilters) => {
    const {page = 1, size = 10, search} = filters
    const paginationQuery = {
        'page[number]': page,
        'page[size]': size,
        'filter[name_cont]': search
    }

    return queryString.stringify(paginationQuery)
}

export const getHarryPotterCharacter = async (filters: CharacterFilters): Promise<ApiResponses<HarryPotterCharacter[]>> => {
    const filterQuery = mapFilters(filters)

    try {
        const characterList = await fetch(`${import.meta.env.VITE_API_URL}/characters?${filterQuery}`)
        const data: ApiResponses<HarryPotterCharacter[]> = await characterList.json()

        return data
    } catch (_error) {
        throw new Error('ERR: Failed to get character list data')
    }
}