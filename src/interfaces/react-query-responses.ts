export interface QueryResponse<T> {
    data: T | null,
    pagination?: {
        currentPage?: number
        nextPage?: number
        prevPage?: number
        lastPage?: number
        dataLength?: number
    },
    isLoading: boolean
    isError: boolean
}