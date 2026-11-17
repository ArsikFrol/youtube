import { GetProfile } from "@/types/profile";
import { axiosInstance } from "./instance";
import { ApiRoutes } from "./constants";

export const getProfile = async (profileId: string): Promise<{ profile: GetProfile }> => {
    const { data } = await axiosInstance.get<GetProfile>(
        `${ApiRoutes.PROFILE}/${profileId}`,
    )

    return { profile: data }
}