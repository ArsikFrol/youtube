import { NextRequest, NextResponse } from "next/server";

import { CORS_HEADERS } from "../../../../../lib/cors";
import { prisma } from "../../../../../lib/prisma";
import { getHistoryVideos } from "../../../../../lib/services/history/get-history";

type typeHistory = 'ALL' | 'VIDEOS' | 'SHORTS' | 'PODCASTS' | 'MUSIC'

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ profileId: string }> }
) {
    try {

        const { profileId } = await params
        const typeHistory = req.nextUrl.searchParams.get('type') as typeHistory
        const search = req.nextUrl.searchParams.get('search')

        if (!profileId) return NextResponse.json(
            { error: 'profileId не передано' },
            { status: 400 },
        )

        const videos = await getHistoryVideos(profileId, search)

        if (!videos) return NextResponse.json(
            { error: 'Плейлист «История» не найден' },
            { status: 404 },
        )

        return NextResponse.json(
            { data: videos }
        )

    } catch (error) {
        console.error('Ошибка GET:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }
}

type TPostHistory = {
    profileId: string
    videoId: string
}

export async function POST(req: NextRequest) {
    try {
        const { profileId, videoId } = await req.json() as TPostHistory

        if (!profileId || !videoId) return NextResponse.json(
            { error: 'profileId и videoId обязательны' },
            { status: 400 },
        )

        const history = await prisma.playlist.findUnique({
            where: { profileId_type: { profileId, type: 'HISTORY' } },
            select: { playlistId: true },
        })

        if (!history) return NextResponse.json(
            { error: 'Плейлист «История» не найден' },
            { status: 404 },
        )

        await prisma.playlistVideo.upsert({
            where: {
                playlistId_videoId: {
                    playlistId: history.playlistId,
                    videoId,
                },
            },
            update: { addedAt: new Date() },
            create: {
                playlistId: history.playlistId,
                videoId,
            },
        })

        return NextResponse.json(
            { ok: true },
            { headers: CORS_HEADERS },
        )

    } catch (error) {
        console.error('Ошибка POST /history::', error)
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 },
        )
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ profileId: string }> }
) {
    const { profileId } = await params;

    if (!profileId) {
        return NextResponse.json(
            { error: 'profileId не передан' },
            { status: 400 }
        );
    }

    try {
        const historyPlaylist = await prisma.playlist.findUnique({
            where: {
                profileId_type: {
                    profileId,
                    type: 'HISTORY',
                },
            },
        });

        if (!historyPlaylist) {
            return NextResponse.json(
                { message: 'История уже пуста или не существует' },
                { status: 200 }
            );
        }

        await prisma.playlistVideo.deleteMany({
            where: {
                playlistId: historyPlaylist.playlistId,
            },
        });

        return NextResponse.json(
            { message: 'Все видео из истории успешно удалены' },
            { status: 200 }
        )

    } catch (error) {
        console.error('Ошибка очистки истории:', error);
        return NextResponse.json(
            { error: 'Не удалось очистить историю' },
            { status: 500 }
        );
    }
}