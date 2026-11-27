import { NextRequest, NextResponse } from "next/server";

import { prisma } from "../../../../lib/prisma";
import { CORS_HEADERS } from "../../../../lib/cors";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ profileId: string }> }
) {

    try {

        const { profileId } = await params

        const profile = await prisma.profile.findFirst({
            where: { profileId },
            select: {
                avatar: true,
                userName: true,
                profileName: true,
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
        })

        return NextResponse.json(profile, {
            headers: CORS_HEADERS
        })

    } catch (error) {
        console.error('Ошибка:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }

}