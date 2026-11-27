'use client'

import { UserCircle2 } from "lucide-react"

import { useTypedRouter } from "@/hooks/useTypedRouter"
import { cn } from "@/lib/utils"
import Subscribed from "./Subscribed"
import { GetVideo } from "@/types/video"
import { useAuthStore } from "@/store/AuthStore"
import { useSubscription } from "@/hooks/useChannel"
import { Subscribers } from "./Subscribers"
import Bell from "./Bell"

export default function Profile({ objVideo }: { objVideo: GetVideo }) {
    const router = useTypedRouter()

    const { userId } = useAuthStore()

    const {
        count, isLoading, isSubscribed, toggleSubscription
    } = useSubscription(objVideo.creator.userName, userId ?? '')

    return (
        <div className='flex items-center gap-x-[50px]'>
            <div className={cn(
                'flex items-center gap-x-[10px]',
                'hover:scale-101 transition-transform duration-300 cursor-pointer'
            )} onClick={() => router.push(`/channels/@${objVideo.creator.userName}`)}>
                <UserCircle2 size={50} strokeWidth={1} />
                <Subscribers channelName={objVideo.creator.channelName} count={count} loading={isLoading} />
            </div>
            {isSubscribed
                ? <Bell toggleSubscription={toggleSubscription} /* changeNotification={} */
                    notification={null} channelName={objVideo.creator.channelName} />
                : <Subscribed toggleSubscription={toggleSubscription}
                    channelName={objVideo.creator.channelName} />
            }
        </div>
    )
}