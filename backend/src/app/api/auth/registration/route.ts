import { NextRequest, NextResponse } from "next/server";
import { CORS_HEADERS } from "../../../../lib/cors";
import { prisma } from "../../../../lib/prisma";

export async function OPTIONS() {
    return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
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
                { status: 409, headers: CORS_HEADERS },
            )
        }

        const profile = await prisma.profile.create({
            data: {
                userName: body.userName,
                profileName: body.name,
                avatar: '',
                email: body.email,
                password: body.password
            },
        })

        return NextResponse.json(profile,
            { headers: CORS_HEADERS }
        )

    } catch (error) {
        console.error('Ошибка:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500, headers: CORS_HEADERS }
        );
    }

}