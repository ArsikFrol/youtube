'use client'

import { UserCircle2 } from "lucide-react"

import Elem from "./Elem"
import Input from "./Input"
import { useComments } from "@/hooks/useComments"

export default function Comments({ videoId }: { videoId: string }) {
    const { comments, refetch } = useComments(videoId)

    if (!comments || comments.length === 0) return

    return (
        <div className='mb-[30px]'>
            <div className='text-[22px] font-medium mt-[20px] mb-[10px]'>{comments.length} Comments</div>
            <div className='flex items-center gap-x-[10px]'>
                <UserCircle2 size={50} strokeWidth={1} />
                <Input videoId={videoId} refetch={refetch} />
            </div>
            <div className='flex flex-col gap-y-[20px] mt-[20px]'>
                {
                    comments.map((obj, index) => <Elem key={index} obj={obj} />)
                }
            </div>
        </div>
    )
}