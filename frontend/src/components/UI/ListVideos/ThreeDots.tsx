import { cn } from '@/lib/utils'
import { Clock, EllipsisVertical, Flag, Redo } from 'lucide-react'
import React, { useState } from 'react'

type Action = {
    icon: React.ReactElement,
    name: string
}

const Actions: Action[] = [
    { icon: <Clock />, name: 'Save to watch leter' },
    { icon: <Redo />, name: 'Share' },
    { icon: <Flag />, name: 'Report' }
]

export function ThreeDots() {
    const [showThreeDots, setShowThreeDots] = useState<boolean>(false)

    const clickThreeDots = (e: React.MouseEvent) => {
        e.stopPropagation()
        setShowThreeDots(true)
    }

    return (
        <div className='relative group/container mt-[10px] w-[40px] h-[40px] flex items-center justify-center'>
            <EllipsisVertical size={25} strokeWidth={2} onClick={(e) => clickThreeDots(e)}
                className={cn(
                    "shrink opacity-0 transition-[opacity,rotate] duration-300",
                    'group-hover:opacity-100 group-hover/container:rotate-12'
                )} />
            <div className={cn(
                ''
            )}>

            </div>
        </div>
    )
}