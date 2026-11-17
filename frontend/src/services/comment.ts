import { GetComment } from "@/types/comment"
import { ApiRoutes } from "./constants"
import { axiosInstance } from "./instance"

export const getComments = async (videoId: string): Promise<{ comments: GetComment[] }> => {
    const { data } = await axiosInstance.get<GetComment[]>(`${ApiRoutes.COMMENT}/${videoId}`)

    return { comments: data }
}

export const postComment = async (videoId: string, profileId: string, text: string) => {
    const { data } = await axiosInstance.post(
        `videos/${videoId}/${ApiRoutes.COMMENT}?profileId=${profileId}`,
        { text }
    )

    return data
}