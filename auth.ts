import CredentialsProvider from "next-auth/providers/credentials"
import { FailedLoginResponse, SuccessLoginResponse } from "@/interfaces"
import { AuthOptions } from "next-auth"

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credential',
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                const response = await fetch(`${process.env.API_URL}/auth/signin`, {
                    method: 'post',
                    body: JSON.stringify({
                        email: credentials?.email,
                        password: credentials?.password
                    }),
                    headers: { 'Content-Type': 'application/json' }
                })
                const payload: SuccessLoginResponse | FailedLoginResponse = await response.json()
                if ('token' in payload) {
                    return {
                        id: payload.user.email,
                        user: payload.user,
                        token: payload.token,
                }
                } else {
                    throw new Error(payload.message)
                }
            }
        })
    ],
    callbacks: {
        jwt: ({ token, user }) => {
            if (user) {
                token.user = (user as any).user;
                token.token = (user as any).token;
            }
            return token
        },
        session: ({ session, token }) => {
            session.user = token.user;
            session.token = token.token;
            return session
        }
    },
    pages: {
        signIn: '/Login',
        error: '/login',
    },
    secret: process.env.NEXTAUTH_SECRET

}


