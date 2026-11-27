import { useEffect, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { Api } from "@/services/api-client"
import { GetProfile } from "@/types/profile"
import { LikedVideo } from "@/types/video"

type Return = {
    profile: GetProfile | null,
    loading: boolean,
    error: Error | null
}

export function useProfile(
    profileId: string,
): Return {
    const [profile, setProfile] = useState<GetProfile | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {

        if (!profileId) return

        async function getProfile() {
            setLoading(true)
            setError(null)

            try {
                const { profile } = await Api.profile.getProfile(profileId!)
                setProfile(profile)
            } catch (error) {
                setError(error as Error)
            } finally {
                setLoading(false)
            }
        }

        getProfile()
    }, [profileId])

    return { error, profile, loading }
}



export function useSubscriptions(profileId: string) {
    return useQuery({
        queryKey: ['subscriptionsProfile', profileId],
        queryFn: async () => {
            const { data: subscriptions } = await Api.profile.getSubscriptions(profileId);
            return subscriptions
        },
        enabled: !!profileId,
    });
}


type ReturnLikedVideos = {
    likedVideos: LikedVideo[] | null,
    loading: boolean,
    error: Error | null
}

export function useLikesVideos(
    profileId: string,
): ReturnLikedVideos {
    const [likedVideos, setLikedVideos] = useState<LikedVideo[] | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {

        if (!profileId) return

        async function getLikedVideos() {
            setLoading(true)
            setError(null)

            try {
                const { data } = await Api.profile.getLikedVideos(profileId)
                setLikedVideos(data)
            } catch (error) {
                setError(error as Error)
            } finally {
                setLoading(false)
            }
        }

        getLikedVideos()
    }, [profileId])

    return { error, likedVideos, loading }
}


export function useGetHistoryVideos(
    profileId: string,
    search: string
) {
    return useQuery({
        queryKey: ['historyVideos', profileId, search],
        queryFn: async () => {
            const { data } = await Api.profile.getHistoryVideos(profileId, search)
            return data
        },
        enabled: !!profileId,
    })
}

export function useClearHistory(profileId: string) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: () => Api.profile.deleteHistoryVideos(profileId),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['historyVideos', profileId],
            })
        },
    })
}