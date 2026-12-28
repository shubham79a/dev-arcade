import { auth, currentUser } from "@clerk/nextjs/server";

// Cache Clerk userId -> primary email for 10 minutes to avoid calling Clerk's REST API on every route
const EMAIL_CACHE_TTL_MS = 10 * 60 * 1000;
const emailCache = new Map<string, { email: string; expiresAt: number }>();

export function cacheUserEmail(userId: string, email: string) {
    if (emailCache.size > 500) {
        emailCache.clear();
    }
    emailCache.set(userId, {
        email,
        expiresAt: Date.now() + EMAIL_CACHE_TTL_MS,
    });
}

export async function getAuthenticatedContext() {
    const authState = await auth();
    if (!authState.userId) {
        return { userId: null, email: null, has: authState.has };
    }

    const cached = emailCache.get(authState.userId);
    if (cached && cached.expiresAt > Date.now()) {
        return { userId: authState.userId, email: cached.email, has: authState.has };
    }

    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress ?? null;
    if (email) {
        cacheUserEmail(authState.userId, email);
    }

    return { userId: authState.userId, email, has: authState.has };
}

export async function getAuthenticatedEmail(): Promise<string | null> {
    const { email } = await getAuthenticatedContext();
    return email;
}
