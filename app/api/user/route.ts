import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST() {
    try {
        const user = await currentUser();
        const email = user?.primaryEmailAddress?.emailAddress;

        if (!email) {
            return NextResponse.json({ error: "Email not found" }, { status: 400 });
        }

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
