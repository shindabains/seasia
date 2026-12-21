import jwt from 'jsonwebtoken'

const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'your-access-secret-key'
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key'

export interface JWTPayload {
  userId: string
  email: string
  role: string
}

export interface RefreshTokenPayload {
  userId: string
  type: 'refresh'
}

export const generateAccessToken = (userId: string, email: string, role: string): string => {
  const payload: JWTPayload = {
    userId,
    email,
    role,
  }

  return jwt.sign(payload, JWT_ACCESS_SECRET, {
    expiresIn: '15m', // 15 minutes
  })
}

export const generateRefreshToken = (userId: string): string => {
  const payload: RefreshTokenPayload = {
    userId,
    type: 'refresh',
  }

  return jwt.sign(payload, JWT_REFRESH_SECRET, {
    expiresIn: '7d', // 7 days
  })
}

export const verifyAccessToken = (token: string): JWTPayload | null => {
  try {
    const decoded = jwt.verify(token, JWT_ACCESS_SECRET) as JWTPayload
    return decoded
  } catch (error) {
    console.error('Access token verification failed:', error)
    return null
  }
}

export const verifyRefreshToken = (token: string): RefreshTokenPayload | null => {
  try {
    const decoded = jwt.verify(token, JWT_REFRESH_SECRET) as RefreshTokenPayload
    return decoded
  } catch (error) {
    console.error('Refresh token verification failed:', error)
    return null
  }
}

export const generateNewAccessToken = (refreshToken: string): string | null => {
  const decoded = verifyRefreshToken(refreshToken)
  if (!decoded) {
    return null
  }

  // Generate new access token using the userId from refresh token
  return generateAccessToken(decoded.userId, '', '') // We'll get user details from DB in the route
}
