'use client'

import { Pause, Settings, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/AuthStore'
import { ModalClear } from './ModalClear'

type Action = {
    icon: React.ReactNode,
    text: string,
    onClick: () => void,
}

export function Actions() {

    const { userId } = useAuthStore()

    const [modalClear, setModalClear] = useState<boolean>(false)

    const clickClear = () => {
        setModalClear(true)
    }

    const ActionsList: Action[] = [
        { icon: <Trash2 size={30} strokeWidth={1} />, text: 'Clear all watch history', onClick: clickClear },
        { icon: <Pause size={30} strokeWidth={1} />, text: 'Pause watch history', onClick: () => { } },
        { icon: <Settings size={30} strokeWidth={1} />, text: 'Manage all history', onClick: () => { } }
    ]

    return (
        <>
            <div className='flex flex-col gap-y-[10px] w-[300px]'>
                {
                    ActionsList.map((obj, i) => {
                        return (
                            <div key={i} className={cn(
                                'group flex items-center gap-x-[10px]',
                                'transition-transform duration-300 cursor-pointer'
                            )} onClick={obj.onClick}>
                                {obj.icon}
                                <div className='group-hover:translate-x-[2px] transition-transform duration-300'>
                                    {obj.text}
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            {modalClear &&
                <ModalClear setModalClear={setModalClear} />
            }
        </>
    )
}