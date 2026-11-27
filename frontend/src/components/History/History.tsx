'use client'

import { ComponentType, useState } from 'react'

import { cn } from '@/lib/utils'
import { Sort } from './Sort'
import { All } from './All/All'
import { Videos } from './Videos/Videos'
import { Shorts } from './Shorts/Shorts'
import { Actions } from './Actions/Actions'
import { Search } from './Actions/Search'

export type SortHistory = 'All' | 'Videos' | 'Shorts' | 'Podcasts' | 'Music'

const component: Record<SortHistory, ComponentType<{ search: string }>> = {
    'All': All,
    'Videos': Videos,
    'Shorts': Shorts,
    'Podcasts': All,
    'Music': All,
}

export function History() {

    const [activeSort, setActiveSort] = useState<SortHistory>('All')
    const [search, setSearch] = useState<string>('')

    const ActiveComponent = component[activeSort]

    return (
        <div className={cn(
            'h-[calc(100vh-65px)] overflow-y-auto',
        )}>
            <Sort setActiveSort={setActiveSort} activeSort={activeSort} />
            <div className='grid grid-cols-[auto_300px] gap-x-[20px] pb-[20px]'>
                <div className='h-[calc(100vh-147px)] overflow-y-auto'>
                    {ActiveComponent
                        ? <ActiveComponent search={search} />
                        : <div>Ошибка!</div>
                    }
                </div>
                <div className='flex flex-col gap-y-[20px] mt-[50px]'>
                    <Search setSearch={setSearch} />
                    <Actions />
                </div>
            </div>
        </div>
    )
}