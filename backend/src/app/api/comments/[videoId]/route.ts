import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ videoId: string }> }
) {

    try {

        const { videoId } = await params

        const comments = await prisma.comment.findMany({
            where: { videoId },
            select: {
                text: true,
                writer: {
                    select: {
                        avatar: true,
                        profileName: true
                    }
                },
            },
            orderBy: { createdAt: 'desc' }
        })

        return NextResponse.json(comments)

    } catch (error) {
        console.error('Ошибка:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        );
    }

}