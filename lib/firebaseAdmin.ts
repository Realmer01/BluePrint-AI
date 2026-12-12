import { createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';
import { NextResponse } from 'next/server';

// Firebase ID tokens are verified against Google's public keys, the way Firebase documents for
// third-party JWT libraries. firebase-admin did the same, but its jwks-rsa dependency require()s the
// ESM-only jose at runtime, which crashes on Vercel; importing jose here lets Next bundle it.
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const googleKeys = createRemoteJWKSet(
    new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));

interface FirebaseClaims extends JWTPayload {
    email?: string,
    email_verified?: boolean,
    name?: string,
    auth_time?: number,
    firebase?: { sign_in_provider?: string }
}

export interface AuthUser {
    email: string,
    name: string
}

// Email/password accounts allowed in (comma-separated). Anyone can create an email/password account
// through Firebase's public API once that provider is enabled for /test-login, so only these test
// accounts are trusted. Server-only, read at runtime.
const testLoginEmails = (process.env.TEST_LOGIN_EMAILS ?? '')
    .split(',').map(email => email.trim().toLowerCase()).filter(Boolean);

// Returns the signed-in user from the "Authorization: Bearer <Firebase ID token>" header, or null
export async function getAuthUser(req: Request): Promise<AuthUser | null> {
    const header = req.headers.get('authorization') ?? '';
    if (!header.startsWith('Bearer ') || !projectId) return null;
    try {
        // Checks the RS256 signature, expiry, audience and issuer
        const { payload: decoded } = await jwtVerify<FirebaseClaims>(header.slice(7), googleKeys, {
            algorithms: ['RS256'],
            audience: projectId,
            issuer: `https://securetoken.google.com/${projectId}`,
        });
        // Firebase also requires a user ID, and issue/sign-in times that aren't in the future
        const now = Date.now() / 1000;
        if (!decoded.sub || (decoded.iat ?? Infinity) > now + 60 || (decoded.auth_time ?? Infinity) > now + 60) return null;
        if (!decoded.email) return null;
        if (decoded.firebase?.sign_in_provider === 'password') {
            if (!testLoginEmails.includes(decoded.email.toLowerCase())) return null;
        } else if (!decoded.email_verified) {
            return null; // Google accounts are always verified
        }
        return { email: decoded.email, name: decoded.name ?? decoded.email.split('@')[0] };
    } catch {
        return null;
    }
}

export const unauthorized = () =>
    NextResponse.json({ error: 'Please sign in to continue.' }, { status: 401 });

export const serverError = (e: unknown) => {
    console.error(e);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
}
