'use client'

import { useCallback } from 'react'

import { useAuthStore } from '@/store/AuthStore'
import { useLikesVideos } from '@/hooks/useProfile'
import { useTypedRouter } from '@/hooks/useTypedRouter'
import Elem from '../UI/ListVideos/Elem'
import { LikedVideo } from '@/types/video'
import { cn } from '@/lib/utils'
import { formatTimeAgo } from '@/lib/formatDate'

export function Videos() {
    const router = useTypedRouter()
    const { userId } = useAuthStore()

    const { likedVideos } = useLikesVideos(userId ?? '')

    const clickVideo = useCallback((videoId: string) => {
        router.push(`/videos/${videoId}`)
    }, [])


    if (!likedVideos?.length) return

    return (
        <div className="grid grid-cols-3 gap-x-[5px] h-[calc(100vh-65px)] overflow-y-auto pb-[20px]">
            {
                likedVideos.map((obj, i) => {
                    return (
                        <div key={i} className='relative group'>
                            <Elem<LikedVideo> clickVideo={clickVideo} obj={obj} />
                            <div className={cn(
                                'absolute left-[15px] top-[15px] px-[15px] bg-white/50 rounded-xl h-[30px]',
                                'flex items-center justify-center text-[14px] font-light opacity-0',
                                'group-hover:opacity-100 transition-[opacity] duration-300'
                            )}>
                                Liked {formatTimeAgo(obj.addedAt)}
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}