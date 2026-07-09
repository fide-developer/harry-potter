import type { FC } from "react";
import Image from "../../../components/image";
import type { HarryPotterCharacter } from "../../../interfaces/character";

interface CharacterInformationsCardProps {
    data: HarryPotterCharacter
}
const CharacterInformationsCard: FC<CharacterInformationsCardProps> = ({data}) => {

    if (!data) return <div>Opps.. The character you're searching isn't available</div>
    return (
        <section>
            <Image src={data.attributes.image} alt={`Images of ${data.attributes.name}`}/>
            <div>
                <h1>{data.attributes.name}</h1>
                <section>
                    <div>
                        <span>Gender</span>
                        <span>{data.attributes.gender || 'N/A'}</span>
                    </div>
                    <div>
                        <span>Nationality</span>
                        <span>{data.attributes.nationality || 'N/A'}</span>
                    </div>
                    <div>
                        <span>Species</span>
                        <span>{data.attributes.species || 'N/A'}</span>
                    </div>
                </section>
            </div>
        </section>
    )
}

export default CharacterInformationsCard