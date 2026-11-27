import { NextRequest, NextResponse } from "next/server";
import { CORS_HEADERS } from "../../../../lib/cors";
import { prisma } from "../../../../lib/prisma";

export async function OPTIONS() {
    return new NextResponse(null, { status: 204 })
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()

        const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''

        if (!email) {
            return NextResponse.json(
                { error: 'Email обязателен' },
                { status: 400 },
            )
        }

        const profile = await prisma.profile.findUnique({
            where: { email },
        })

        if (!profile) {
            return NextResponse.json(
                { error: 'Профиль с таким email не найден' },
                { status: 401 },
            )
        }

        return NextResponse.json(
            {
                data: {
                    id: profile.profileId,
                    email: profile.email,
                    name: profile.profileName,
                    image: profile.avatar,
                },
            },
            { status: 200 },
        )
    } catch (error) {
        console.error('Ошибка входа:', error)
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 },
        )
    }
}