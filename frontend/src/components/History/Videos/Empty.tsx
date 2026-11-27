'use client'

import { useTypedRouter } from '@/hooks/useTypedRouter'
import { cn } from '@/lib/utils'

export function Empty() {
    const router = useTypedRouter()

    return (
        <div className={cn(
            'flex items-center justify-center h-[calc(100vh-150px)] text-[20px] font-light',
        )}>
            <div className=''>История пуста</div>

        </div>
    )
}