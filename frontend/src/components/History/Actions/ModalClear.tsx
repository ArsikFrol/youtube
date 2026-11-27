'use client'

import { useRef } from 'react'
import toast from 'react-hot-toast'
import { useClickAway } from 'react-use'

import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/AuthStore'
import { useClearHistory } from '@/hooks/useProfile'
import { useEscape } from '@/hooks/useEscape'

export function ModalClear(
    {
        setModalClear
    }: {
        setModalClear: (value: boolean) => void
    }
) {
    const { userId } = useAuthStore()
    const clearHistory = useClearHistory(userId ?? '')

    const ref = useRef<HTMLDivElement>(null)

    const clickClear = () => {

        clearHistory.mutate(undefined, {
            onSuccess: () => toast.success('История очищена'),
            onError: () => toast.error('Не удалось очистить историю'),
        })
        setModalClear(false)
    }

    useClickAway(ref, () => setModalClear(false))
    useEscape(() => setModalClear(false))

    return (
        <div className={cn(
            'fixed left-0 top-0 w-full h-screen bg-black/50',
        )}>
            <div className={cn(
                'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
                'bg-white rounded-2xl p-[30px]'
            )} ref={ref}>
                <div className='text-center text-[18px] font-light mb-[30px]'>
                    <div className=''>«Очистить историю?</div>
                    <div className=''>Это действие нельзя отменить — все записи будут удалены.</div>
                </div>
                <div className='flex items-center gap-x-[20px] justify-center'>
                    <div className={cn(
                        'w-[150px] h-[40px] flex items-center justify-center bg-red-500 text-white rounded-xl',
                        'hover:translate-y-[-2px] transition-transform duration-300 cursor-pointer',
                        'font-light'
                    )} onClick={clickClear}>
                        Очистить
                    </div>
                    <div className={cn(
                        'w-[150px] h-[40px] flex items-center justify-center shadow rounded-xl',
                        'hover:translate-y-[-2px] transition-transform duration-300 cursor-pointer',
                        'font-light'
                    )} onClick={() => setModalClear(false)}>
                        Отмена
                    </div>
                </div>
                <div className='text-[12px] font-light mt-[20px]'>
                    * История хранится только для вашего профиля
                </div>
            </div>
        </div>
    )
}