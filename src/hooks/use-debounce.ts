import { useRef } from "react"

const useDebounce = () => {
    const debounceRefs = useRef<number | null>(null)

    const debouncedFunction = (callbacks: () => void, delay?: number) => {
        if (debounceRefs.current !== null) clearTimeout(debounceRefs.current)
        debounceRefs.current = setTimeout(() => {
            debounceRefs.current = null
            callbacks()
        }, delay ?? 300)
    }

    return debouncedFunction
}

export default useDebounce