'use client'

import { useCallback, useEffect } from "react"

import Elem from "./Elem"
import { useTypedRouter } from "@/hooks/useTypedRouter"
import { useGetVideos } from "@/hooks/useVideos"
import { ClipLoaderUI } from "../ClipLoader"
import { Empty } from "./Empty"
import { useSearchParams } from "next/navigation"

export default function ListVideos() {
    const searchParams = useSearchParams()
    const router = useTypedRouter()

    const { error, listVideos, loading } = useGetVideos(searchParams.get('search') ?? '')

    const clickVideo = useCallback((videoId: string) => {
        router.push(`/videos/${videoId}`)
    }, [])

    if (loading) return <ClipLoaderUI />
    if (!listVideos || listVideos.length === 0) return <Empty />

    return (
        <div className="grid grid-cols-3 gap-x-[5px] gap-y-[20px] h-[calc(100vh-65px)] overflow-y-auto">
            {
                listVideos.map((obj, index) => {
                    return (
                        <Elem key={index} obj={obj} clickVideo={clickVideo} />
                    )
                })
            }
        </div>
    )
}