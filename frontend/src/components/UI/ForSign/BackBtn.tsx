'use client'

import { ChevronLeft } from 'lucide-react'

import { useTypedRouter } from '@/hooks/useTypedRouter'
import { cn } from '@/lib/utils'

export function BackBtn() {
    const router = useTypedRouter()

    return (
        <div className={cn(
            'group absolute top-[20px] left-[20px] bg-gray-200 rounded-2xl w-[300px]',
            'flex gap-x-[10px] items-center justify-center py-[5px] cursor-pointer'
        )} onClick={() => router.push('/')}>
            <ChevronLeft size={30} strokeWidth={1}
                className='group-hover:translate-x-[-5px] transition-transform duration-300' />
            <div className='font-light'>Верунться на главную</div>
        </div>
    )
}