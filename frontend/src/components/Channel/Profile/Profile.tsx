'use client'

import { useGetChannel } from '@/hooks/useChannel'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import { ckb } from 'zod/v4/locales'

export function Profile() {
    const pathName = usePathname()
    const userName = pathName.split('/')[2]

    const { channel, error, loading } = useGetChannel(userName ?? '')

    console.log(channel)

    return (
        <div className={cn(
            '',
        )}>

        </div>
    )
}