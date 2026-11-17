'use client'

import { MoveRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { useTypedRouter } from "@/hooks/useTypedRouter"

export function Unauthenticated() {
    const router = useTypedRouter()

    return (
        <div className={cn(
            "group w-[250px] h-[40px] bg-red-500 rounded-2xl",
            'flex items-center justify-center gap-x-[10px]',
            'hover:translate-y-[-2px] transition-transform duration-300 cursor-pointer'
        )} onClick={() => router.push('/signUp')}>
            <div className='text-white'>
                Создать профиль
            </div>
            <MoveRight className="group-hover:translate-x-[5px] transition-transform duration-300 cursor-pointer"
                size={25} strokeWidth={1} color="white" />
        </div>
    )
}