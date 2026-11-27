import { useCallback, useEffect, useState } from "react"

import { patchReaction } from "@/services/reaction"
import { Api } from "@/services/api-client"

type TReactionType = 'LIKE' | 'DISLIKE'

type TReaction = {
    likes: number,
    disLikes: number,
    userReaction: TReactionType | null
}

type TReturn = {
    reactions: TReaction | null,
    loading: boolean,
    error: Error | null,
    toggleReaction: (type: TReactionType) => Promise<void>
}

export function useReaction(
    videoId: string,
    profileId: string,
): TReturn {

    const [reactions, setReactions] = useState<TReaction | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        async function getReaction() {
            setLoading(true)
            setError(null)

            try {
                const { data } = await Api.reaction.getReaction(videoId, profileId)
                setReactions(data)
            } catch (error) {
                setError(error as Error)
            } finally {
                setLoading(false)
            }
        }

        getReaction()
    }, [videoId, profileId])

    const toggleReaction = useCallback(async (type: TReactionType) => {
        try {
            const { likes, disLikes, userReaction } = await patchReaction(videoId, {
                profileId,
                reactionType: type,
            })

            setReactions({ likes: likes, disLikes: disLikes, userReaction })

        } catch (err) {
            setError(err as Error)
            console.error('Ошибка при обновлении реакции:', err)
        }
    }, [videoId, profileId])

    return { reactions, loading, error, toggleReaction }
}