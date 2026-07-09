import type { FC } from "react";
import { useCharacterList } from "../../api/query-hooks/character/use-character-list";
import CharacterCard from "./components/CharacterCards";
import { useSearch } from "../../hooks/use-search";



export const CharacterPage: FC = () => {
    const {data, isLoading, isError} = useCharacterList()
    const {searchValue, updateSearchValue} = useSearch()
    
    if (isError) return <div>Error Loading Page</div>
    return (
        <section>
            <h1>Harry Potter Characters Directory</h1>
            {/* filters here, assuming for now only support search by name */}
            <input type="text" placeholder="search" value={searchValue} onChange={(event) => updateSearchValue(event.target.value)} />

            <ul>
                {!isLoading && data && data.map((character) => {
                    return (
                        <li key={character.id}>
                           <CharacterCard data={character} />
                        </li>
                    )
                })}
            </ul>
            {/* Pagination here */}

        </section>
    )
}