import toast from "react-hot-toast"

import { cn } from "@/lib/utils"

export default function Subscribed({
    toggleSubscription,
    channelName,
}: {
    toggleSubscription: () => void,
    channelName: string,
}) {

    const clickSubscribe = () => {
        toggleSubscription()
        toast.success(`Вы подписались на ${channelName}`)
    }

    return (
        <div className={cn(
            'bg-gray-900 rounded-3xl w-[150px] h-[50px] flex items-center justify-center text-white font-medium',
            'hover:scale-105 transition-transform duration-300 cursor-pointer'
        )} onClick={clickSubscribe}>
            Subscribe
        </div>
    )
}