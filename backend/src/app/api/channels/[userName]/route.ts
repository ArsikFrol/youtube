import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ userName: string }> }
) {
    try {
        const { userName } = await params

        if (!userName) return NextResponse.json(
            { error: 'userName не передано' },
            { status: 400 }
        )

        const data = await prisma.channel.findFirst({
            where: { userName },
            select: {
                channelName: true,
                userName: true,
                subscribers: true,
                description: true,
                logo: true,
                preview: true,
            }
        })

        return NextResponse.json(
            { data: data },
        )

    } catch (error) {
        console.error('Ошибка GET:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }
}