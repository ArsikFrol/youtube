'use client'

import { ClosedCaption, UserCircle2, VolumeX } from "lucide-react"

import { formatTimeAgo, formatViews } from "@/lib/formatDate"
import { cn } from "@/lib/utils"
import { ThreeDots } from "./ThreeDots"

type BaseContent = {
    videoId: string
    title: string
    preview: string,
    views: number,
    createdAt: Date,
    creator: {
        channelId: string
        channelName: string
        subscribers: number
    }
}

type Props<T extends BaseContent> = {
    obj: T,

    clickVideo: (videoId: string) => void
}

export default function Elem<T extends BaseContent>({ clickVideo, obj }: Props<T>) {
    return (
        <div className={cn(
            "group flex flex-col justify-between p-[10px] rounded-2xl",
            'hover:bg-gray-100 transition-all duration-500 cursor-pointer'
        )} onClick={() => clickVideo(obj.videoId)}>
            <div className='group relative w-full h-[300px] bg-gray-400 rounded-2xl'>
                <div className={cn(
                    'absolute right-[20px] top-[10px]',
                    'flex items-center flex-col gap-y-[10px]',
                    'opacity-0 group-hover:opacity-100 transition-opacity duration-300'
                )}>
                    <VolumeX size={30} />
                    <ClosedCaption size={30} />
                </div>
            </div>
            <div className='flex justify-between'>
                <div className='flex items-center gap-x-[10px] my-[10px]'>
                    <UserCircle2 size={40} strokeWidth={1} />
                    <div className=''>
                        <div className='font-medium'>{obj.title}</div>
                        <div className='font-light'>{obj.creator.channelName}</div>
                    </div>
                </div>
                <ThreeDots />
            </div>
            <div className='flex items-center gap-x-[10px]'>
                <div className=''>{formatViews(obj.views)} views</div>
                <div className=''>-</div>
                <div className=''>{formatTimeAgo(obj.createdAt)}</div>
            </div>
        </div>
    )
}