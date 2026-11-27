import { NextRequest, NextResponse } from "next/server";

import { prisma } from "../../../../../lib/prisma";

/* 

Начал менять channelId на userName

*/


export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ channelId: string }> }
) {
    try {

        const profileId = req.nextUrl.searchParams.get('profileId')
        const { channelId } = await params

        if (!profileId || profileId.trim() === '') return NextResponse.json(
            { error: `profileId: ${profileId} не передан` },
            { status: 400 }
        )

        if (!channelId || channelId.trim() === '') return NextResponse.json(
            { error: `channelId: ${channelId} не передан` },
            { status: 400 }
        )

        const [channel, profile] = await Promise.all([
            prisma.channel.findUnique({
                where: { channelId }
            }),
            prisma.profile.findUnique({
                where: { profileId }
            })
        ])

        if (!channel) return NextResponse.json(
            { error: `channel не найден. channelId: ${channelId}` },
            { status: 404 }
        )

        if (!profile) return NextResponse.json(
            { error: `profile не найден. profileId: ${profileId}` },
            { status: 404 }
        )

        if (channel.ownerId === profileId) return NextResponse.json(
            { error: `Нельзя подписаться на свой канал. profileId: ${profileId}` },
            { status: 400 }
        )

        const subscription = await prisma.subscription.findUnique({
            where: {
                profileId_channelId: {
                    profileId,
                    channelId
                }
            }
        })

        let action: 'created' | 'removed'

        if (subscription) {
            await prisma.subscription.delete({
                where: {
                    profileId_channelId: { profileId, channelId }
                }
            })

            action = 'removed'
        } else {
            await prisma.subscription.create({
                data: {
                    profileId,
                    channelId
                }
            })

            action = 'created'
        }

        const subscribers = await prisma.subscription.count({
            where: { channelId }
        })

        return NextResponse.json({
            count: subscribers,
            isSubscribed: action === 'created'
        })

    } catch (error) {
        console.error('Ошибка:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }
}

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ channelId: string }> }
) {
    try {

        const { channelId } = await params
        const profileId = req.nextUrl.searchParams.get('profileId')

        const count = await prisma.subscription.count({
            where: { channelId }
        })

        if (!profileId) {
            return NextResponse.json(
                { data: { count } }
            )
        }

        const subscription = await prisma.subscription.findUnique({
            where: { profileId_channelId: { profileId, channelId } }
        })

        return NextResponse.json(
            { data: { count, isSubscribed: !!subscription } }
        )

    } catch (error) {
        console.error('Ошибка GET:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }
}