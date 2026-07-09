import { QueryClient, QueryClientProvider } from "react-query"
import { MemoryRouter, Route, Routes } from "react-router"

const client = new QueryClient()

const generateTestWrapper = (searchParams: string, url?: string) => ({children}) => {
    return (
        <QueryClientProvider client={client}>
            <MemoryRouter initialEntries={[`${url ?? '/'}?${searchParams}`]}>
            <Routes>
                <Route path={url ?? '/'} element={<>{children}</>} />
            </Routes>
            </MemoryRouter>
        </QueryClientProvider>
    )
}

export default generateTestWrapper