import Skeleton from "react-loading-skeleton"
import 'react-loading-skeleton/dist/skeleton.css'

export function Loading() {
    return (
        <div className="flex items-center gap-x-[25px] h-[44px]">
            <Skeleton width={105} height={44} borderRadius={16} />
            <Skeleton circle width={30} height={30} />
            <Skeleton circle width={40} height={40} />
        </div>
    )
}