import { useQuery } from "react-query"
import { getHarryPotterCharacter } from "../../fetch/character/get-harry-potter-character"
import { useParams, useSearchParams } from "react-router"
import type { HarryPotterCharacter } from "../../../interfaces/character"
import type { QueryResponse } from "../../../interfaces/react-query-responses"
import { getHarryPotterCharacterDetails } from "../../fetch/character/get-harry-potter-character-details"

export const useCharacterDetails = (): QueryResponse<HarryPotterCharacter> => {
    const params = useParams()

    const characterId = params.characterId

    const {data, isLoading, isError} = useQuery({
        queryFn: () => getHarryPotterCharacterDetails(characterId),
        queryKey: ['character_details', characterId]
    })


    return {
        data: data?.data ?? null,
        isLoading,
        isError
    }
}