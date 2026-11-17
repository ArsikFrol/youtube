'use client'

import { ChevronDown } from "lucide-react"
import { useCallback, useState } from "react"
import { useSession } from "next-auth/react"

import { TypeRoutes, useTypedRouter } from "@/hooks/useTypedRouter"
import Elem from "./Elem"
import { cn } from "@/lib/utils"
import { useProfile } from "@/hooks/useProfile"

export function Subscritions() {
    const router = useTypedRouter()
    const { data: session } = useSession()

    const { profile } = useProfile(session?.user.id, !!session?.user.id)

    const [showAllSubsc, setShowAllSubsc] = useState<boolean>(false)

    const clickSubscription = useCallback((link: TypeRoutes) => {
        router.push(link)
    }, [])

    if (!profile) return
    if (profile.subscriptions.length < 1) return

    return (
        <div className='border-t border-gray-100 pt-[10px]'>
            <div className='mt-[10px]'>Subscritions</div>
            <div className=''>
                {
                    profile.subscriptions.slice(0, showAllSubsc ? profile.subscriptions.length : 5).map((obj, index) => {
                        return (
                            <Elem key={index} obj={obj} clickSubscription={clickSubscription} />
                        )
                    })
                }
            </div>
            <div className={cn(
                'group flex justify-center items-center gap-x-[10px] cursor-pointer py-[10px]',
                'hover:bg-gray-50 hover:rounded-2xl'
            )} onClick={() => setShowAllSubsc(!showAllSubsc)}>
                <ChevronDown size={24} className={cn(
                    showAllSubsc ? 'rotate-180' : '',
                    "group-hover:scale-110 transition-transform duration-300"
                )} />
                <div className=''>Show more</div>
            </div>
        </div>
    )
}