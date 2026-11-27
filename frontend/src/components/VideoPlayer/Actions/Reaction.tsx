'use client'

import { ThumbsDown, ThumbsUp } from "lucide-react"

import { formatViews } from "@/lib/formatDate"
import { cn } from "@/lib/utils"
import { GetVideo } from "@/types/video"
import { useAuthStore } from "@/store/AuthStore"
import { useReaction } from "@/hooks/useReaction"
import React from "react"

export default function Reaction({ objVideo }: { objVideo: GetVideo }) {

    const { userId } = useAuthStore()

    const { reactions, toggleReaction } = useReaction(objVideo.videoId, userId ?? '')

    const clickLike = () => {
        toggleReaction('LIKE')
    }

    const clickDisLike = () => {
        toggleReaction('DISLIKE')
    }

    return (
        <div className='flex items-center bg-gray-100 rounded-2xl'>
            <div className={cn(
                'group flex items-center gap-x-[5px] rounded-2xl py-[7px] px-[25px]',
                'hover:bg-gray-200 transition-colors duration-300 cursor-pointer'
            )} onClick={clickLike}>
                {
                    React.cloneElement(<ThumbsUp size={30} strokeWidth={1.5}
                        className="group-hover:scale-101 transition-all duration-300 cursor-pointer" />, {
                        fill: reactions?.userReaction === 'LIKE' ? 'black' : 'white'
                    })
                }
                <div className='text-[16px] font-medium'>
                    {formatViews(reactions?.likes ?? 0)}
                </div>
            </div>
            <div className='w-[1px] h-[18px] bg-gray-200'></div>
            <div className={cn(
                'group flex items-center gap-x-[5px] rounded-2xl py-[7px] px-[25px]',
                'hover:bg-gray-200 transition-colors duration-300 cursor-pointer'
            )} onClick={clickDisLike}>
                {
                    React.cloneElement(<ThumbsDown size={30} strokeWidth={1.5}
                        className="group-hover:scale-101 transition-all duration-300 cursor-pointer" />, {
                        fill: reactions?.userReaction === 'DISLIKE' ? 'black' : 'white'
                    })
                }
                <div className='text-[16px] font-medium'>{formatViews(reactions?.disLikes ?? 0)}</div>
            </div>
        </div>
    )
}