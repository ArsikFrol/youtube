'use client'

import { UserCircle2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { List } from "./List"
import { useProfile } from "@/hooks/useProfile"
import { useAuthStore } from "@/store/AuthStore"

export function Actions(
    { showActions, setShowActions }: { showActions: boolean, setShowActions: (value: boolean) => void }
) {
    const { userId } = useAuthStore()

    const { profile } = useProfile(userId ?? '')

    if (!profile) return

    return (
        <div className={cn(
            'absolute z-10 right-[40px] top-[60px]',
            'bg-gray-200 rounded-b-2xl rounded-l-2xl shadow',
            'transition-[opacity] duration-200 ease-out',
            showActions
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none',
        )}>
            <div className='flex items-center gap-x-[20px] px-[30px] pt-[10px] pb-[10px] border-b border-gray-400'>
                {profile.avatar
                    ? <img src={profile.avatar}
                        className="w-[50px] h-[50px] rounded-2xl" />
                    : <UserCircle2 size={50} strokeWidth={1} />
                }
                <div className=''>
                    <div className=''>{profile.profileName}</div>
                    <div className='text-[14px] font-light text-gray-700'>@{profile.userName}</div>
                </div>
            </div>
            <List setShowActions={setShowActions} />
        </div>
    )
}