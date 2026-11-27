import { UserCircle2Icon } from "lucide-react"

import { cn } from "@/lib/utils"
import { TypeRoutes } from "@/hooks/useTypedRouter"
import { Subscription } from "@/types/profile"

type Props = {
    obj: Subscription,

    clickSubscription: (link: TypeRoutes) => void
}

export default function Elem({ clickSubscription, obj }: Props) {
    return (
        <div className={cn(
            'group flex items-center gap-x-[15px] px-[10px] py-[15px]',
            'hover:bg-gray-50 hover:rounded-2xl cursor-pointer'
        )} onClick={() => clickSubscription(`/channels/@${obj.userName}`)}>
            <UserCircle2Icon size={30} strokeWidth={1} className="group-hover:scale-110 transition-transform duration-300" />
            <div>{obj.channelName}</div>
        </div>
    )
}