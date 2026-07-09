import type { ApiResponses } from "../../../interfaces/api-responses"
import type { HarryPotterCharacter } from "../../../interfaces/character"


export const getHarryPotterCharacterDetails = async (id: string): Promise<ApiResponses<HarryPotterCharacter>> => {

    try {
        const characterList = await fetch(`${import.meta.env.VITE_API_URL}/characters/${id}`)
        const data: ApiResponses<HarryPotterCharacter> = await characterList.json()

        return data
    } catch (_error) {
        throw new Error('ERR: Failed to get characters details data')
    }
}