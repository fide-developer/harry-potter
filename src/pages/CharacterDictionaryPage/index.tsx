import type { FC } from "react";
import { useCharacterList } from "../../api/query-hooks/character/use-character-list";
import CharacterCard from "./components/CharacterCards";
import { useSearch } from "../../hooks/use-search";
import Pagination from "../../components/pagination";



export const CharacterPage: FC = () => {
    const {data, isLoading, isError, pagination} = useCharacterList()
    const {searchValue, updateSearchValue} = useSearch()
    
    if (isError) return <div>Error Loading Page</div>
    return (
        <section>
            <h1>Harry Potter Characters Directory</h1>
            {/* filters here, assuming for now only support search by name */}
            <input type="text" role="search" placeholder="search" value={searchValue} onChange={(event) => updateSearchValue(event.target.value)} name="search-directory"/>

            {!isLoading && (
                <ul>
                    {data && data.map((character) => {
                        return (
                            <li key={character.id}>
                            <CharacterCard data={character} />
                            </li>
                        )
                    })}
                    {!data && <li>No Data Found</li>}
                </ul>
            )}

            {/* need to replace with proper skeleton loader later on, I use this just for simplicity */}
            {isLoading && <div>Loading ...</div>}
            {/* Pagination here */}
            <Pagination {...pagination} />
        </section>
    )
}