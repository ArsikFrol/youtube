import GitHub from "next-auth/providers/github"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import NextAuth from "next-auth"

import { ApiRoutes } from "@/services/constants"
import { axiosInstance } from "@/services/instance"

type LoginResponse = {
    data: {
        id: string
        email: string
        name: string,
        image?: string
    }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        GitHub({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        }),
        Credentials({
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' }
            },

            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null
                }

                try {

                    const { data } = await axiosInstance.post<LoginResponse>(`auth/${ApiRoutes.LOGIN}`, {
                        email: credentials.email,
                        password: credentials.password
                    })

                    const profile = data.data ?? data

                    if (!profile) return null

                    return {
                        id: String(profile.id),
                        name: profile.name ?? null,
                        email: profile.email ?? null,
                        image: profile.image ?? null
                    }

                } catch (error) {
                    console.error('Ошибка входа:', error)
                    return null
                }
            },
        })
    ],
    session: { strategy: 'jwt' },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string
            }
            return session
        },
    },
})