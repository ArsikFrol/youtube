import { useEffect, useState } from "react"

import { Api } from "@/services/api-client"
import { GetProfile } from "@/types/profile"

type Return = {
    profile: GetProfile | null,
    loading: boolean,
    error: Error | null
}

export function useProfile(
    profileId: string | undefined,
    enabled = true,
): Return {
    const [profile, setProfile] = useState<GetProfile | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        if (!enabled || !profileId) {
            setLoading(false)
            return
        }

        let cancelled = false

        async function getProfile() {
            setLoading(true)
            setError(null)

            try {
                const { profile } = await Api.profile.getProfile(profileId!)
                if (!cancelled) setProfile(profile)
            } catch (error) {
                if (!cancelled) setError(error as Error)
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        getProfile()

        return () => {
            cancelled = true
        }
    }, [profileId, enabled])

    return { error, profile, loading }
}