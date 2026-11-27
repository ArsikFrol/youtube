import { NextRequest, NextResponse } from 'next/server'

const ALLOWED_ORIGINS = [
    'http://localhost:3000',
]

function corsHeaders(origin: string | null) {
    const isAllowed = origin !== null && ALLOWED_ORIGINS.includes(origin)

    return {
        'Access-Control-Allow-Origin': isAllowed ? origin : '',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS, PATCH',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Credentials': 'true',
    }
}

export function middleware(req: NextRequest) {

    if (req.method === 'OPTIONS') {
        return new NextResponse(null, { status: 204, headers: corsHeaders(req.headers.get('origin')) })
    }

    const res = NextResponse.next()
    Object.entries(corsHeaders(req.headers.get('origin'))).forEach(
        ([key, value]) => res.headers.set(key, value),
    )
    return res
}

export const config = {
    matcher: '/api/:path*',
}