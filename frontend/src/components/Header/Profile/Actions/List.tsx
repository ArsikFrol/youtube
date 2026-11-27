'use client'

import { LogOut, Settings } from "lucide-react"
import { signOut } from "next-auth/react"
import React from "react"

import { cn } from "@/lib/utils"
import { TypeRoutes, useTypedRouter } from "@/hooks/useTypedRouter"

type Action = {
    slug: string,
    name: string,
    icon: React.ReactElement,
    link: TypeRoutes
}

const Actions: Action[] = [
    { slug: 'settings', link: '/settings', name: 'Настройки', icon: <Settings size={30} strokeWidth={1} /> }
]

export function List(
    { setShowActions }: { setShowActions: (value: boolean) => void }
) {
    const router = useTypedRouter()

    const clickElem = (link: TypeRoutes) => {
        router.push(link)
        setShowActions(false)
    }

    const clickSignOut = () => {
        signOut()
    }

    return (
        <div className={cn(
            'mt-[20px]'
        )}>
            <div className='flex flex-col gap-y-[10px] mb-[10px] pl-[10px]'>
                {
                    Actions.map((action, i) => {
                        return (
                            <div key={i} className={cn(
                                'group flex items-center gap-x-[10px] cursor-pointer',
                            )} onClick={() => clickElem(action.link)}>
                                {action.icon}
                                <div className={cn(
                                    'group-hover:translate-x-[5px] transition-transform duration-300'
                                )}>{action.name}</div>
                            </div>
                        )
                    })
                }
            </div>
            <div className='group flex items-center gap-x-[10px] px-[10px] pb-[10px] cursor-pointer'
                onClick={clickSignOut}>
                <LogOut strokeWidth={1} size={30} />
                <div className='group-hover:translate-x-[5px] transition-transform duration-300'>Выйти</div>
            </div>
        </div>
    )
}