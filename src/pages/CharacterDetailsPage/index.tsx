import type { FC } from "react";
import { useCharacterDetails } from "../../api/query-hooks/character/use-character-details";
import CharacterInformationsCard from "./components/CharacterInformationsCard";


const CharacterDetailsPage: FC = () => {
    const {data, isLoading, isError} = useCharacterDetails()
    
    if (isError) return <div>Error Loading Page</div>
    if (isLoading) return <div>Loading ...</div>
    
    return (
        <div>
            <CharacterInformationsCard data={data} />
        </div>
    )
}

export default CharacterDetailsPage