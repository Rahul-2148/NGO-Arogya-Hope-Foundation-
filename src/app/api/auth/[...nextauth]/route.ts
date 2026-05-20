import NextAuth from 'next-auth'
import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { connectToDatabase } from '@/lib/mongoose'
import User, { type Role } from '@/models/User'
import { verifyPassword } from '@/lib/hash'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials) return null
        await connectToDatabase()
        const user = await User.findOne({ email: credentials.email }).lean<{
          _id: { toString(): string }
          email: string
          password: string
          name?: string
          role: Role
        }>()
        if (!user) return null
        const valid = await verifyPassword(credentials.password, user.password)
        if (!valid) return null
        return { id: user._id.toString(), email: user.email, name: user.name, role: user.role }
      }
    })
  ],
  session: { strategy: 'jwt' },
  jwt: { secret: process.env.NEXTAUTH_SECRET },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role || 'USER'
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (!session.user) {
        session.user = {
          id: token.id || '',
          role: (token.role || 'USER') as Role,
          email: token.email,
          name: token.name,
          image: null,
        }
      }

      session.user.id = token.id || session.user.id || ''
      session.user.role = (token.role || session.user.role || 'USER') as Role
      session.user.email = token.email || session.user.email
      session.user.name = token.name || session.user.name
      return session
    }
  }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
