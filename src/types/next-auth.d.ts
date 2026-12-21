
import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface Session {
    accessToken?: string
    refreshToken?: string
    user: {
      id: string
      email: string
      name: string
      role: string
    } & NextAuth.DefaultSession['user']
  }

  interface User {
    id: string
    email: string
    name: string
    role: string
  }

  interface JWT {
    accessToken?: string
    refreshToken?: string
    role?: string
  }
}
