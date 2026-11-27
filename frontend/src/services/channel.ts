import { Channel } from "@/types/channel"
import { ApiRoutes } from "./constants"
import { axiosInstance } from "./instance"

export const getChannel = async (userName: string): Promise<{ data: Channel }> => {
    const { data } = await axiosInstance.get<{ data: Channel }>(`${ApiRoutes.CHANNEL}/${userName}`)

    return data
}

export const getSubscription = async (channelId: string, profileId: string): Promise<
    { data: { count: number, isSubscribed: boolean } }
> => {
    const { data } = await axiosInstance.get(`${ApiRoutes.CHANNEL}/${channelId}/${ApiRoutes.SUBSCRIPTION}`,
        { params: { profileId } }
    )

    return data
}

type ReturnToggleSub = {
    isSubscribed: boolean
    count: number
    action: 'created' | 'removed'
}

export const toggleSubscription = async (channelId: string, profileId: string): Promise<ReturnToggleSub> => {
    const { data } = await axiosInstance.patch(
        `${ApiRoutes.CHANNEL}/${channelId}/${ApiRoutes.SUBSCRIPTION}?profileId=${profileId}`
    )

    return data
}
