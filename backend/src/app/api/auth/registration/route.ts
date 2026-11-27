import { NextRequest, NextResponse } from "next/server";
import { CORS_HEADERS } from "../../../../lib/cors";
import { prisma } from "../../../../lib/prisma";

export async function OPTIONS() {
    return new NextResponse(null, { status: 204 })
}

type Body = {
    email: string
    password: string
    name: string,
    userName: string

    agreeAdvertisement: boolean
}

export async function POST(
    req: NextRequest
) {
    try {

        const body: Body = await req.json()

        const existing = await prisma.profile.findUnique({
            where: { userName: body.userName },
        })

        if (existing) {
            return NextResponse.json(
                { error: 'Профиль уже существует' },
                { status: 409 },
            )
        }

        const profile = await prisma.profile.create({
            data: {
                userName: body.userName,
                profileName: body.name,
                avatar: '',
                email: body.email,
                password: body.password,
            },
        })

        await prisma.playlist.createMany({
            data: [
                {
                    profileId: profile.profileId,
                    title: 'Понравившиеся',
                    type: 'LIKED'
                },
                {
                    profileId: profile.profileId,
                    title: 'Посмотреть позже',
                    type: 'WATCH_LATER'
                },
                {
                    profileId: profile.profileId,
                    title: 'История',
                    type: 'HISTORY'
                }
            ]
        })

        return NextResponse.json(profile,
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