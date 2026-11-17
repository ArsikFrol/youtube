'use client'

import { ObtainingAdvertising } from "@/components/ObtainingAdvertising";
import { useTypedRouter } from "@/hooks/useTypedRouter";
import { cn } from "@/lib/utils";
import { MoveLeft } from "lucide-react";

export default function page() {
    const router = useTypedRouter()

    return (
        <div className='relative'>
            <div className={cn(
                'group absolute top-[20px] left-[20px] flex items-center justify-center gap-x-[15px]',
                'py-[10px] w-[300px]',
                'bg-gray-200 rounded-2xl hover:translate-y-[-2px] transition-transform duration-300 cursor-pointer'
            )} onClick={() => router.push('/signUp')}>
                <MoveLeft size={25} strokeWidth={1} className={cn(
                    'group-hover:translate-x-[-5px] transition-transform duration-300'
                )} />
                <div className=''>Вернуться к регистрации</div>
            </div>
            <ObtainingAdvertising />
        </div>
    )
}