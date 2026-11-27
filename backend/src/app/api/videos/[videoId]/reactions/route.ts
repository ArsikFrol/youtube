import { NextRequest, NextResponse } from "next/server"
import { prisma } from "../../../../../lib/prisma"
import { CORS_HEADERS } from "../../../../../lib/cors"

type ReactionType = 'LIKE' | 'DISLIKE'

type Action = 'removed' | 'updated' | 'created'

type TPatchVideo = {
    profileId: string
    reactionType: 'LIKE' | 'DISLIKE'
}

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ videoId: string }> }
) {
    try {

        const { videoId } = await params
        const { profileId, reactionType } = await req.json() as TPatchVideo

        if (!videoId) return NextResponse.json(
            { error: 'videoId не передано' },
            { status: 404 }
        )

        if (!profileId) {
            return NextResponse.json(
                { error: 'profileId обязателен' },
                { status: 400 }
            );
        }

        if (!reactionType) {
            return NextResponse.json(
                { error: 'reactionType обязателен' },
                { status: 400 }
            );
        }

        const [video, profile] = await Promise.all([
            prisma.video.findUnique({ where: { videoId } }),
            prisma.profile.findUnique({ where: { profileId } }),
        ])

        if (!video) return NextResponse.json(
            { error: `video с таким videoId: ${videoId} нет` },
            { status: 404 }
        )

        if (!profile) return NextResponse.json(
            { error: `Профиля с таким profileId: ${profileId} не нашлось` },
            { status: 404 }
        )

        const reaction = await prisma.reaction.findUnique({
            where: {
                profileId_videoId: {
                    profileId,
                    videoId
                }
            }
        })

        let action: Action
        let finalType: ReactionType | null = reactionType

        await prisma.$transaction(async (tx) => {
            if (reaction) {
                if (reaction.reactionType === reactionType) {
                    await tx.reaction.delete({
                        where: {
                            profileId_videoId: { profileId, videoId },
                        },
                    })

                    action = 'removed'
                    finalType = null
                } else {
                    await tx.reaction.update({
                        where: {
                            profileId_videoId: { profileId, videoId },
                        },
                        data: { reactionType },
                    })

                    action = 'updated'
                }
            } else {
                await tx.reaction.create({
                    data: {
                        reactionType,
                        profileId,
                        videoId,
                    },
                })

                action = 'created'
            }

            const likedPlaylist = await tx.playlist.findUnique({
                where: { profileId_type: { profileId, type: 'LIKED' } },
                select: { playlistId: true },
            })

            if (likedPlaylist) {
                if (finalType === 'LIKE') {
                    await tx.playlistVideo.upsert({
                        where: {
                            playlistId_videoId: {
                                playlistId: likedPlaylist.playlistId,
                                videoId,
                            },
                        },
                        update: {},
                        create: {
                            playlistId: likedPlaylist.playlistId,
                            videoId,
                        },
                    })
                } else {
                    await tx.playlistVideo.deleteMany({
                        where: {
                            playlistId: likedPlaylist.playlistId,
                            videoId,
                        },
                    })
                }
            }
        })

        const [likes, disLikes] = await Promise.all([
            prisma.reaction.count({
                where: {
                    videoId,
                    reactionType: 'LIKE'
                }
            }),
            prisma.reaction.count({
                where: {
                    videoId,
                    reactionType: 'DISLIKE'
                }
            })
        ])

        return NextResponse.json({
            action,
            likes,
            disLikes,
            userReaction: action === 'removed' ? null : reactionType
        }, {
            headers: CORS_HEADERS,
        })

    } catch (error) {
        console.error('Ошибка PATCH /reaction::', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }
}


export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ videoId: string }> }
) {

    try {

        const { videoId } = await params
        const profileId = req.nextUrl.searchParams.get('profileId')

        const video = await prisma.video.findFirst({
            where: { videoId }
        })

        if (!video) return NextResponse.json(
            { error: `Видео с таким ${videoId} не нашлось` },
            { status: 404 }
        )

        const counts = await prisma.reaction.groupBy({
            by: ['reactionType'],
            where: { videoId },
            _count: true
        })

        const likes = counts.find(c => c.reactionType === 'LIKE')?._count ?? 0
        const disLikes = counts.find(c => c.reactionType === 'DISLIKE')?._count ?? 0


        let userReaction: 'LIKE' | 'DISLIKE' | null = null

        if (profileId) {
            const reaction = await prisma.reaction.findUnique({
                where: { profileId_videoId: { profileId, videoId } },
                select: { reactionType: true }
            })

            userReaction = reaction?.reactionType ?? null
        }

        return NextResponse.json(
            { data: { likes, disLikes, userReaction } },
            { headers: CORS_HEADERS }
        )

    } catch (error) {
        console.error('Ошибка:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }

}