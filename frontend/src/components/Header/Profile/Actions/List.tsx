'use client'

import { LogOut } from "lucide-react"
import { signOut } from "next-auth/react"

import { cn } from "@/lib/utils"

type Props = {

}

export function List(props: Props) {

    const clickSignOut = () => {
        signOut()
    }

    return (
        <div className={cn(
            'mt-[20px]'
        )}>
            <div className='group flex items-center gap-x-[10px] px-[10px] pb-[10px] cursor-pointer'
                onClick={clickSignOut}>
                <LogOut strokeWidth={1} size={30} />
                <div className='group-hover:translate-x-[5px] transition-transform duration-300'>Выйти</div>
            </div>
        </div>
    )
}