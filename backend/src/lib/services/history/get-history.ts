import { NextResponse } from "next/server"
import { CORS_HEADERS } from "../../cors"
import { prisma } from "../../prisma"
import { Prisma } from "../../../generated/prisma/client"

export async function getHistoryVideos(
    profileId: string, search: string
) {
    const videosWhere: Prisma.PlaylistVideoWhereInput | undefined = search?.trim()
        ? {
            video: {
                OR: [
                    { title: { contains: search, mode: 'insensitive' } },
                    { description: { contains: search, mode: 'insensitive' } },
                ],
            },
        }
        : undefined

    const playlist = await prisma.playlist.findUnique({
        where: {
            profileId_type: { profileId, type: 'HISTORY' },
        },
        select: {
            videos: {
                orderBy: { addedAt: 'desc' },
                where: videosWhere,
                select: {
                    addedAt: true,
                    video: {
                        select: {
                            videoId: true,
                            title: true,
                            description: true,
                            preview: true,
                            views: true,
                            createdAt: true,
                            creator: {
                                select: {
                                    channelId: true,
                                    channelName: true,
                                    subscribers: true,
                                    subscriptions: {
                                        where: { profileId },
                                        select: {
                                            subscriptionId: true,
                                            notification: true,
                                        },
                                        take: 1,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    })

    if (!playlist) return null

    return playlist.videos.map(item => {
        const subscription = item.video.creator.subscriptions[0] ?? null
        return {
            ...item.video,
            addedAt: item.addedAt,
            isSubscribed: !!subscription,
        }
    })
}