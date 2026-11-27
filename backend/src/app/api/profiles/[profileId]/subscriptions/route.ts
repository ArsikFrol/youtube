import { NextRequest, NextResponse } from "next/server";

import { CORS_HEADERS } from "../../../../../lib/cors";
import { prisma } from "../../../../../lib/prisma";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ profileId: string }> }
) {
    try {
        const { profileId } = await params

        const profile = await prisma.profile.findFirst({
            where: { profileId },
            select: {
                subscriptions: {
                    select: {
                        channel: {
                            select: {
                                channelId: true,
                                channelName: true,
                                userName: true,
                                subscribers: true,
                                description: true,
                                logo: true,
                            }
                        }
                    }
                }
            }
        })

        if (!profile) return NextResponse.json(
            { error: `Профиля с таким profileId: ${profileId} не нашлось` },
            { status: 404 }
        )

        const data = profile.subscriptions.map(s => s.channel)

        return NextResponse.json(
            data,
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