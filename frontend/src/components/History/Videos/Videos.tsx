'use client'

import { useCallback, useMemo } from 'react'

import { useGetHistoryVideos } from '@/hooks/useProfile'
import { useAuthStore } from '@/store/AuthStore'
import { useTypedRouter } from '@/hooks/useTypedRouter'
import { cn } from '@/lib/utils'
import { formatTimeAgo, groupByDate } from '@/lib/formatDate'
import Elem from '@/components/UI/ListVideos/Elem'
import { HistoryVideo } from '@/types/video'
import { Empty } from './Empty'
import { Loading } from './Loading'

export function Videos(
    { search }:
        { search: string }
) {
    const router = useTypedRouter()
    const { userId } = useAuthStore()

    const { data: historyVideos, isLoading: loading, error } = useGetHistoryVideos(userId ?? '', search)

    const groups = useMemo(
        () => groupByDate(historyVideos ?? []),
        [historyVideos],
    )

    const clickVideo = useCallback((videoId: string) => {
        router.push(`/videos/${videoId}`)
    }, [])


    if (loading) return <Loading />
    if (!historyVideos?.length) return <Empty />

    return (
        groups.map((group, i) => {
            return (
                <div key={i}>
                    <div className='text-[18px] font-light pl-[10px] my-[10px]'>{group.label}</div>
                    <div className='grid grid-cols-3 gap-x-[5px]'>
                        {
                            group.videos.map((obj, i) => {
                                return (
                                    <div key={i} className='relative group'>
                                        <Elem<HistoryVideo> clickVideo={clickVideo} obj={obj} />
                                        <div className={cn(
                                            'absolute left-[15px] top-[15px] px-[15px] bg-white/50 rounded-xl h-[30px]',
                                            'flex items-center justify-center text-[14px] font-light opacity-0',
                                            'group-hover:opacity-100 transition-[opacity] duration-300'
                                        )}>
                                            Viewed {formatTimeAgo(obj.addedAt)}
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            )
        })
    )
}