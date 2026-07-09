import type { FC } from "react"
import { Link } from "react-router"
import Card from "../../../../components/card"
import Image from "../../../../components/image"
import style from './characterCards.module.scss'
import type { HarryPotterCharacter } from "../../../../interfaces/character"


interface CharacterCardProps {
    data: HarryPotterCharacter
}

const CharacterCard: FC<CharacterCardProps> = ({ data }) => {
    return (
        <Link to={`/${data.id}`} className={style.cardLink}>
            <Card className={style.cardContainer}>
                <Image src={data.attributes.image} alt={`Images of ${data.attributes.name}`} className={style.cardImage}/>
                <div id={data.id}>
                    <h1 className={style.cardTitle}>{data.attributes.name}</h1>
                    <section className={style.cardDescription}>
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
            </Card>
        </Link>
    )
}

export default CharacterCard