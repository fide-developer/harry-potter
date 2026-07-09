export interface QueryResponse<T> {
    data: T | null,
    pagination?: QueryPagination,
    isLoading: boolean
    isError: boolean
}

export interface QueryPagination {
    currentPage?: number
    nextPage?: number
    prevPage?: number
    lastPage?: number
    dataLength?: number
}