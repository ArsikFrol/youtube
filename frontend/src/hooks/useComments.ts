import { Api } from "@/services/api-client"
import { GetComment } from "@/types/comment"
import { useCallback, useEffect, useState } from "react"

type Return = {
    comments: GetComment[] | null,
    loading: boolean,
    error: Error | null,
    refetch: () => Promise<void>
}

export function useComments(
    videoId: string,
): Return {
    const [comments, setComments] = useState<GetComment[] | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<Error | null>(null)

    const fetchComments = useCallback(async () => {
        if (!videoId?.trim()) {
            setLoading(false)
            return
        }

        setLoading(true)
        setError(null)

        try {
            const { comments } = await Api.comment.getComments(videoId)
            setComments(comments)
        } catch (e) {
            setError(e as Error)
        } finally {
            setLoading(false)
        }
    }, [videoId])

    useEffect(() => {
        fetchComments()
    }, [fetchComments])

    return { comments, loading, error, refetch: fetchComments }
}