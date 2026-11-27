import { useQueryClient } from "@tanstack/react-query";

import { GetProfile, Subscription } from "@/types/profile";
import { axiosInstance } from "./instance";
import { ApiRoutes } from "./constants";
import { HistoryVideo, LikedVideo } from "@/types/video";

export const getProfile = async (profileId: string): Promise<{ profile: GetProfile }> => {
    const { data } = await axiosInstance.get<GetProfile>(`${ApiRoutes.PROFILE}/${profileId}`)

    return { profile: data }
}

export const getSubscriptions = async (profileId: string): Promise<{ data: Subscription[] }> => {
    const data = await axiosInstance.get(`${ApiRoutes.PROFILE}/${profileId}/${ApiRoutes.SUBSCRIPTION}`)

    return data
}

export const getLikedVideos = async (profileId: string): Promise<{ data: LikedVideo[] }> => {
    const { data } = await axiosInstance.get<{ data: LikedVideo[] }>(
        `${ApiRoutes.PROFILE}/${profileId}/${ApiRoutes.LIKEDVIDEOS}`
    )

    return data
}

export const getHistoryVideos = async (profileId: string, search: string): Promise<{ data: HistoryVideo[] }> => {
    const { data } = await axiosInstance.get<{ data: HistoryVideo[] }>(
        `${ApiRoutes.PROFILE}/${profileId}/${ApiRoutes.HISTORYVIDEOS}`, { params: { search } }
    )

    return data
}

export const deleteHistoryVideos = async (profileId: string) => {
    await axiosInstance.delete(
        `${ApiRoutes.PROFILE}/${profileId}/${ApiRoutes.HISTORYVIDEOS}`
    )
}

export const postHistoryVideo = async (profileId: string, videoId: string) =>
    await axiosInstance.post(
        `${ApiRoutes.PROFILE}/${profileId}/${ApiRoutes.HISTORYVIDEOS}`, { profileId, videoId }
    )