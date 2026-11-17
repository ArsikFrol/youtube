import { cn } from "@/lib/utils"
import { MoveRight } from "lucide-react"

export function Empty() {
    return (
        <div className="h-[calc(100vh-65px)] flex flex-col gap-y-[50px] items-center justify-center">
            <div className='text-[25px] font-light'>Видео с таким названием или описанием нет :(</div>
            <div className={cn(
                'group flex items-center gap-x-[20px] bg-blue-500 rounded-2xl py-[10px] px-[30px]',
                'hover:translate-y-[-2px] transition-transform duration-300 cursor-pointer'
            )}>
                <div className='text-white text-[18px] font-light'>Вернуться на главную</div>
                <MoveRight size={25} strokeWidth={1} className={cn(
                    'text-white group-hover:translate-x-[5px] transition-transform duration-300'
                )} />
            </div>
        </div>
    )
}