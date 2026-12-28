import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { cacheUserEmail, getAuthenticatedEmail } from "@/lib/auth";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST() {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const cachedEmail = await getAuthenticatedEmail();
        if (cachedEmail) {
            const existing = await db
                .select()
                .from(usersTable)
                .where(eq(usersTable.email, cachedEmail));

            if (existing.length > 0) {
                return NextResponse.json(existing[0]);
            }
        }

        const user = await currentUser();
        const email = user?.primaryEmailAddress?.emailAddress;

        if (!email) {
            return NextResponse.json({ error: "Email not found" }, { status: 400 });
        }

        cacheUserEmail(userId, email);

        const existing = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.email, email));

        if (existing.length > 0) {
            return NextResponse.json(existing[0]);
        }

        const [created] = await db
            .insert(usersTable)
            .values({
                name: user?.fullName ?? "",
                email,
                points: 0,
            })
            .returning();

        return NextResponse.json(created);
    } catch (error) {
        console.error("Failed to fetch or provision user:", error);
        return NextResponse.json(
            { error: "Failed to load user profile" },
            { status: 500 }
        );
    }
}
