export interface PaginationLinks {
    "self": string,
    "current": string,
    "next": string,
    "last": string
}

export interface Pagination {
    "current": number,
    "records": number,
    "next": number,
    "last": number,
    "prev": number
}

export interface ApiResponses<T> {
    data: T,
    meta: {
        pagination: Pagination,
        copyright: string,
        generated_at: string
    },
    links: PaginationLinks
}

export interface PaginationFilters {
    size?: number,
    page?: number
}