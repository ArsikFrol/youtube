import { ApiRoutes } from "./constants"
import { axiosInstance } from "./instance"

type Data = {
    email: string
    password: string
    name: string

    agreeAdvertisement: boolean
}

export const postProfile = async (data: Data) => await axiosInstance.post(`/auth/${ApiRoutes.REGISTRATION}`, data)