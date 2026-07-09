import { useCallback, useState } from "react"
import { useSearchParams } from "react-router"
import useDebounce from "./use-debounce"

export const useSearch = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const [searchValue, setSearchValue] = useState<string>(searchParams.get('search') ?? '')
    const debounce = useDebounce()

    // debounce it
    const updateSearchValue = useCallback((searchValue: string) => {
        setSearchValue(searchValue)
        // to defer the searchparams update -- change it to debounce
        debounce(() => {
            const newSearchParams = new URLSearchParams(searchParams)
            if (searchValue) newSearchParams.set('search', searchValue)
            else newSearchParams.delete('search')

            setSearchParams(newSearchParams)
        })
    }, [setSearchParams])
    
    return {
        searchValue, updateSearchValue
    }
}