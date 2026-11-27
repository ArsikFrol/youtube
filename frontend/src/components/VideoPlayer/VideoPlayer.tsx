'use client'

import { usePathname } from "next/navigation"
import { useEffect } from "react"

import { formatTimeAgo, formatViews } from "@/lib/formatDate"
import Comments from "./Comments/Comments"
import { useGetVideo } from "@/hooks/useVideos"
import Actions from "./Actions/Actions"
import { Loading } from "./Loading"
import { useAuthStore } from "@/store/AuthStore"
import { postHistoryVideo } from "@/services/profile"

export default function VideoPlayer() {
    const pathName = usePathname()
    const videoId = pathName.split('/')[2]

    const { userId } = useAuthStore()

    const { error, loading, objVideo } = useGetVideo(videoId, userId ?? '')

    useEffect(() => {
        if (!userId) return
        postHistoryVideo(userId, videoId).catch(() => { })
    }, [userId, videoId])

    if (!userId || loading || !objVideo) return <Loading />

    return (
        <div className='w-full h-[calc(100vh-65px)] overflow-y-auto'>
            <div className="w-full h-[720px] bg-gray-400 rounded-2xl mt-[10px]"></div>
            <div className='font-medium text-[20px] my-[10px]'>{objVideo.title}</div>
            <Actions objVideo={objVideo} />
            <div className='bg-gray-100 rounded-2xl p-[20px]'>
                <div className='flex items-center gap-x-[10px] font-medium'>
                    <div className=''>{formatViews(objVideo.views)} views</div>
                    <div className=''>{formatTimeAgo(objVideo.createdAt)}</div>
                </div>
                <div className='text-[14px] font-light'>{objVideo.description}</div>
            </div>
            <Comments videoId={objVideo.videoId} />
        </div>
    )
}