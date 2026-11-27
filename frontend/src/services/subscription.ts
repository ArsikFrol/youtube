import { ApiRoutes } from "./constants"
import { axiosInstance } from "./instance"

export const getSubscriptions = async (videoId: string): Promise<{ data: { count: number } }> => {
    const { data } = await axiosInstance.get(`${ApiRoutes.VIDEOS}/${videoId}/${ApiRoutes.SUBSCRIPTION}`)

    return data
}