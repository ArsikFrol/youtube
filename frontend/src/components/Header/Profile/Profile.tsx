'use client'

import { Bell, Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRef, useState } from "react";
import { useClickAway } from "react-use";

import { cn } from "@/lib/utils";
import { Unauthenticated } from "./Unauthenticated";
import { Avatar } from "./Avatar";
import 'react-loading-skeleton/dist/skeleton.css'
import { Loading } from "./Loading";
import { Actions } from "./Actions/Actions";

export default function Profile() {
    const [showActions, setShowActions] = useState<boolean>(false)
    const [showNotification, setShowNotification] = useState<boolean>(false)

    const ref = useRef<HTMLDivElement>(null)

    const { status } = useSession()

    const clickCreate = () => {

    }

    const clickBell = () => {

    }

    useClickAway(ref, () => setShowActions(false))

    if (status === 'loading') return <Loading />
    if (status === 'unauthenticated') return <Unauthenticated />

    return (
        <div ref={ref}>
            <div className="flex items-center gap-x-[25px]">
                <div className={cn(
                    'flex items-center gap-x-[5px] bg-gray-100 rounded-2xl py-[10px] px-[20px]',
                    'hover:bg-gray-200 transition-all duration-300 cursor-pointer'
                )} onClick={clickCreate} >
                    <Plus />
                    <div className=''>Create</div>
                </div>
                <Bell size={30} className="hover:scale-110 transition-transform duration-300 cursor-pointer"
                    onClick={clickBell} strokeWidth={1.5} />
                <div onClick={() => setShowActions(!showActions)}>
                    <Avatar />
                </div>
            </div>
            <Actions showActions={showActions} setShowActions={setShowActions} />
        </div>
    )
}