'use client'

import { UserCircle2 } from "lucide-react"
import { useSession } from "next-auth/react"
import Skeleton from "react-loading-skeleton"

import { cn } from "@/lib/utils"
import 'react-loading-skeleton/dist/skeleton.css'

export function Avatar() {

    const { data: session, status } = useSession()

    if (status === 'loading') return <Skeleton circle width={40} height={40} />
    if (!session || !session.user.image)
        return <UserCircle2 size={30} strokeWidth={1.5}
            className="hover:scale-110 transition-transform duration-300 cursor-pointer" />

    return (
        <img src={session.user.image} alt='' draggable='false'
            className={cn(
                "w-[40px] h-[40px] rounded-4xl",
                "hover:scale-110 transition-transform duration-300 cursor-pointer"
            )} />
    )
}