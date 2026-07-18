import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export function verifyAdminSession(): boolean {
  try {
    const sessionCookie = cookies().get('admin_session')?.value;
    
    if (!sessionCookie) {
      return false;
    }

    const secret = process.env.JWT_SECRET || 'fallback-secret-jwt';
    const decoded = jwt.verify(sessionCookie, secret) as any;

    return decoded && decoded.role === 'admin';
  } catch (error) {
    return false;
  }
}
