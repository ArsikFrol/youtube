import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useState } from "react"

import { Api } from "@/services/api-client"
import { Channel } from "@/types/channel"

type Return = {
    channel: Channel | null,
    loading: boolean,
    error: Error | null
}

export function useGetChannel(
    userName: string,
): Return {
    const [channel, setChannel] = useState<Channel | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {

        if (!userName) return

        async function getChannel() {
            setLoading(true)
            setError(null)

            try {
                const { data } = await Api.channel.getChannel(userName)
                setChannel(data)
            } catch (error) {
                setError(error as Error)
            } finally {
                setLoading(false)
            }
        }

        getChannel()
    }, [userName])

    return { error, channel, loading }
}

export function useSubscription(
    userName: string,
    profileId: string,
) {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ['subscription', userName, profileId],
        queryFn: async () => {
            const { data } = await Api.channel.getSubscription(userName, profileId);
            return data;
        },
        enabled: !!profileId,
    });

    const toggleMutation = useMutation({
        mutationFn: () => Api.channel.toggleSubscription(userName, profileId),
        onSuccess: (data) => {
            queryClient.setQueryData(['subscription', userName, profileId], {
                count: data.count,
                isSubscribed: data.isSubscribed,
            });

            queryClient.invalidateQueries({ queryKey: ['subscriptionsProfile'] });
        },
        onError: (err) => {
            console.error('Ошибка при обновлении подписки:', err);
        },
    });

    return {
        count: query.data?.count ?? 0,
        isSubscribed: query.data?.isSubscribed ?? null,
        isLoading: query.isLoading,
        isToggling: toggleMutation.isPending,
        error: query.error,
        toggleSubscription: () => toggleMutation.mutateAsync(),
    };
}