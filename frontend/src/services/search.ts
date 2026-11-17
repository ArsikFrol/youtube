import { Search } from "@/types/search"
import { ApiRoutes } from "./constants"
import { axiosInstance } from "./instance"

export const getSearch = async (value: string): Promise<Search[]> => {

    const params = new URLSearchParams

    if (value.length) params.set('value', value)

    const qs = params.toString()
    const url = qs ? `${ApiRoutes.SEARCH}?${qs}` : ApiRoutes.SEARCH

    const { data } = await axiosInstance.get<Search[]>(url)

    return data
}