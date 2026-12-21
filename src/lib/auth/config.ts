import { generateAccessToken, generateRefreshToken } from '@/lib/auth/jwt'
import clientPromise from '@/lib/db/connection'
import type { AuditLog } from '@/lib/db/models'
import bcrypt from 'bcryptjs'
import type { AuthOptions, Session, User } from 'next-auth'
import type { AdapterUser } from 'next-auth/adapters'
import type { JWT } from 'next-auth/jwt'
import CredentialsProvider from 'next-auth/providers/credentials'

interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
  accessToken: string;
  refreshToken: string;
}

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Missing credentials')
        }

        try {
          const client = await clientPromise
          const db = client.db('8f8dd20c645f')

          const user = await db.collection('users').findOne({ email: credentials.email })
          if (!user) {
            throw new Error('Invalid credentials')
          }

          // Check if password is hashed (bcrypt hashes start with $2a$, $2b$, or $2y$)
          const isPasswordHashed = user.password && user.password.startsWith('$2')
          
          let isValidPassword = false
          if (isPasswordHashed) {
            // Password is hashed, use bcrypt comparison
            isValidPassword = await bcrypt.compare(credentials.password, user.password)
          } else {
            // Password is plain text (legacy), compare directly
            isValidPassword = user.password === credentials.password
            
            // If password matches and it's plain text, hash it for future logins
            if (isValidPassword) {
              const hashedPassword = await bcrypt.hash(credentials.password, 12)
              await db.collection('users').updateOne(
                { _id: user._id },
                {
                  $set: {
                    password: hashedPassword,
                    updatedAt: new Date()
                  }
                }
              )
              console.warn(`Migrated password to bcrypt for user: ${user.email}`)
            }
          }
          
          if (!isValidPassword) {
            throw new Error('Invalid credentials')
          }

          // Generate tokens
          const accessToken = generateAccessToken(user._id.toString(), user.email, user.role)
          const refreshToken = generateRefreshToken(user._id.toString())

          // Store refresh token in user document
          await db.collection('users').updateOne(
            { _id: user._id },
            {
              $set: {
                refreshToken: refreshToken,
                lastLogin: new Date(),
                updatedAt: new Date()
              }
            }
          )

          // Create audit log for successful login
          try {
            const auditLog: Omit<AuditLog, '_id'> = {
              userId: user._id.toString(),
              userName: user.name,
              userEmail: user.email,
              action: 'LOGIN',
              resourceType: 'SYSTEM',
              resourceId: 'auth',
              resourceName: 'Admin Panel',
              details: `User ${user.name} logged in successfully`,
              ipAddress: '127.0.0.1', // Will be updated by middleware if available
              userAgent: 'Unknown', // Will be updated by middleware if available
              status: 'SUCCESS',
              timestamp: new Date()
            };
            await db.collection<AuditLog>('audit_logs').insertOne(auditLog);
          } catch (auditError) {
            // Don't fail login if audit log fails
            console.error('Failed to create login audit log:', auditError);
          }

          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            role: user.role,
            accessToken,
            refreshToken,
          }
        } catch (error) {
          console.error('Auth error:', error)
          throw new Error('Authentication failed')
        }
      }
    }),
    // Dev-only provider for Rapid Account Switching (no password, email only)
    CredentialsProvider({
      id: 'dev-impersonate',
      name: 'Dev Impersonate',
      credentials: {
        email: { label: 'Email', type: 'email' },
        devMode: { label: 'Dev Mode', type: 'text' }
      },
      async authorize(credentials) {
        // Only enabled in non-production and when rapid switch is enabled
        if (process.env.NODE_ENV === 'production') return null
        if (process.env.NEXT_PUBLIC_ENABLE_RAPID_SWITCH !== 'true') return null
        if (!credentials?.email || credentials.devMode !== 'true') return null

        try {
          const client = await clientPromise
          const db = client.db('8f8dd20c645f')

          const user = await db.collection('users').findOne({ email: credentials.email })
          if (!user) {
            return null
          }

          // Generate tokens as if normal login
          const accessToken = generateAccessToken(user._id.toString(), user.email, user.role)
          const refreshToken = generateRefreshToken(user._id.toString())

          await db.collection('users').updateOne(
            { _id: user._id },
            {
              $set: {
                refreshToken,
                lastLogin: new Date(),
                updatedAt: new Date()
              }
            }
          )

          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            role: user.role,
            accessToken,
            refreshToken
          }
        } catch (error) {
          console.error('Dev impersonate auth error:', error)
          return null
        }
      }
    })
  ],
  session: {
    strategy: 'jwt' as const,
    maxAge: 24 * 60 * 60, // 24 hours
  },
  jwt: {
    maxAge: 15 * 60, // 15 minutes for access token
  },
  callbacks: {
    async jwt({ token, user }) {
      const typedUser = user as (User & Partial<AuthUser>) | AdapterUser | undefined
      if (typedUser) {
        const u = typedUser as Partial<AuthUser>
        const t = token as JWT & { accessToken?: string; refreshToken?: string; role?: string }
        t.accessToken = u.accessToken || ''
        t.refreshToken = u.refreshToken || ''
        t.role = u.role || ''
      }
      return token
    },
    async session({ session, token }) {
      const t = token as JWT & { accessToken?: string; refreshToken?: string; role?: string; sub?: string }
      const s = session as Session & {
        accessToken?: string
        refreshToken?: string
        user: Session['user'] & { id?: string; role?: string }
      }
      s.accessToken = t.accessToken || ''
      s.refreshToken = t.refreshToken || ''
      s.user.id = t.sub
      s.user.role = t.role || ''
      return s
    },
  },
  pages: {
    signIn: '/admin/login',
    error: '/admin/login',
  },
  secret: process.env.NEXTAUTH_SECRET || '',
}