import { useEffect, useState } from "react"

import { Api } from "@/services/api-client"
import { Search } from "@/types/search"

type Return = {
    listSearch: Search[] | null,
    loading: boolean,
    error: Error | null
}

export function useSearch(value: string, enabled = true): Return {
    const [listSearch, setSearch] = useState<Search[] | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        if (!enabled) {
            setLoading(false)
            return
        }

        let cancelled = false

        async function getSearch() {
            setLoading(true)
            setError(null)

            try {
                const search = await Api.search.getSearch(value)
                if (!cancelled) setSearch(search)
            } catch (error) {
                if (!cancelled) setError(error as Error)
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        getSearch()

        return () => {
            cancelled = true
        }
    }, [value, enabled])

    return { error, listSearch, loading }
}