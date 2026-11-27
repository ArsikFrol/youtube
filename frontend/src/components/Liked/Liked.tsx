'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'
import { Sort } from './Sort'
import { Videos } from './Videos'
import { All } from './All'
import { Shorts } from './Shorts'

export type TSortLiked = "All" | 'Videos' | 'Shorts'

const component: Record<TSortLiked, React.ReactNode> = {
    'All': <All />,
    'Videos': <Videos />,
    'Shorts': <Shorts />,
}

export function Liked() {
    const [activeSort, setActiveSort] = useState<TSortLiked>('All')

    return (
        <div className={cn(
            ' h-[calc(100vh-65px)] overflow-y-auto',
        )}>
            <Sort setActiveSort={setActiveSort} activeSort={activeSort} />
            {
                component[activeSort] ?? <div className=''>Ошибка!</div>
            }
        </div>
    )
}