import { NextRequest, NextResponse } from "next/server";
import { CORS_HEADERS } from "../../../../../lib/cors";
import { prisma } from "../../../../../lib/prisma";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ profileId: string }> }
) {
    try {
        const { profileId } = await params

        if (!profileId) return NextResponse.json(
            { error: 'profileId не передано' },
            { status: 400 }
        )

        const playlist = await prisma.playlist.findUnique({
            where: {
                profileId_type: { profileId, type: 'LIKED' },
            },
            select: {
                videos: {
                    orderBy: { addedAt: 'asc' },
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

        if (!playlist) return NextResponse.json(
            { error: 'Плейлист «Понравившиеся» не найден' },
            { status: 404 },
        )

        const videos = playlist.videos.map(item => {
            const subscription = item.video.creator.subscriptions[0] ?? null

            return {
                ...item.video,
                addedAt: item.addedAt,
                isSubscribed: !!subscription,
            }
        })

        return NextResponse.json(
            { data: videos },
            { headers: CORS_HEADERS }
        )

    } catch (error) {
        console.error('Ошибка GET:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }
}