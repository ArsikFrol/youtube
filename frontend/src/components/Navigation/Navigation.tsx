'use client'

import {
    Clapperboard, Clock, Download,
    House, ListVideo, PcCase, RotateCcwClock, SquareUserRound, ThumbsUp
} from "lucide-react"
import { useCallback, useState } from "react"
import { JSX } from "react/jsx-runtime"

import { TypeRoutes, useTypedRouter } from "@/hooks/useTypedRouter"
import Elem from "./Elem"
import { cn } from "@/lib/utils"
import { Subscritions } from "./Subscritions/Subscritions"

type Props = {
    showOnlyIcon?: boolean
}

export type TActiveElemNav = | 'Home' | 'Shorts' | 'Your channel'
    | 'History' | 'Playlists' | 'Watch later' | 'Liked videos'
    | 'Your videos' | 'Downloads'

export type TElemNav = {
    id: number,
    elem: JSX.Element,
    text: TActiveElemNav,
    link: TypeRoutes
}

const listElem: TElemNav[] = [
    { id: 1, elem: <House size={24} />, text: 'Home', link: '/' },
    { id: 2, elem: <PcCase size={24} />, text: 'Shorts', link: '/shorts' },
    { id: 3, elem: <SquareUserRound size={24} />, text: 'Your channel', link: '/your-channel' },
    { id: 4, elem: <RotateCcwClock size={24} />, text: 'History', link: '/history' },
    { id: 5, elem: <ListVideo size={24} />, text: 'Playlists', link: '/playlists' },
    { id: 6, elem: <Clock size={24} />, text: 'Watch later', link: '/watch-later' },
    { id: 7, elem: <ThumbsUp size={24} />, text: 'Liked videos', link: '/liked-videos' },
    { id: 8, elem: <Clapperboard size={24} />, text: 'Your videos', link: '/your-videos' },
    { id: 9, elem: <Download size={24} />, text: 'Downloads', link: '/downloads' }
]

export default function Navigation({ showOnlyIcon }: Props) {
    const router = useTypedRouter()

    const [activeELemNav, setActiveELemNav] = useState<TActiveElemNav>('Home')

    const clickElemNav = useCallback((obj: { text: TActiveElemNav, link: TypeRoutes }) => {
        setActiveELemNav(obj.text)
        router.push(obj.link)
    }, [])

    return (
        <div className={cn(
            "flex flex-col overflow-y-auto h-[calc(100vh-65px)]",
            showOnlyIcon ? 'w-[50px]' : 'w-[200px]'
        )}>
            <div className='flex flex-col gap-y-[5px] border-b border-gray-100 pb-[10px]'>
                {
                    listElem.slice(0, 2).map((obj, i) => {
                        return (
                            <Elem key={i} obj={obj} activeELemNav={activeELemNav} clickElem={clickElemNav} />
                        )
                    })
                }
            </div>
            <div className='flex flex-col gap-y-[5px] py-[10px]'>
                {
                    listElem.slice(2, 9).map((obj, i) => {
                        return (
                            <Elem key={i} activeELemNav={activeELemNav} obj={obj} clickElem={clickElemNav} />
                        )
                    })
                }
            </div>
            <Subscritions />
        </div>
    )
}