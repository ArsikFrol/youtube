import Skeleton from 'react-loading-skeleton'

import { formatViews } from '@/lib/formatDate'

export function Subscribers(
    {
        channelName,
        loading,
        count
    }: {
        channelName: string,
        loading: boolean,
        count: number
    }
) {
    return (
        <div className=''>
            <div className='font-medium'>{channelName}</div>
            {loading ? (
                <Skeleton
                    width={105}
                    height={14}
                    borderRadius={4}
                    baseColor='#d1d5db'
                    highlightColor='#e5e7eb'
                    inline
                />
            ) : (
                formatViews(count ?? 0) + ' subscribers'
            )}
        </div>
    )
}