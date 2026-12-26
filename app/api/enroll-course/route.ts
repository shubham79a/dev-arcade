import { db } from "@/config/db";
import { CourseTable, EnrolledCourseTable } from "@/config/schema";
import { parseJsonBody, parsePositiveInt } from "@/lib/validation";
import { currentUser } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const [user, body] = await Promise.all([
            currentUser(),
            parseJsonBody<{ courseId?: unknown }>(req),
        ]);

        const email = user?.primaryEmailAddress?.emailAddress;
        if (!email) {
            return NextResponse.json(
                { error: "User not authenticated" },
                { status: 401 }
            );
        }

        const courseId = parsePositiveInt(body?.courseId);
        if (!courseId) {
            return NextResponse.json(
                { error: "Invalid courseId" },
                { status: 400 }
            );
        }

        const courseRows = await db
            .select({ id: CourseTable.id })
            .from(CourseTable)
            .where(eq(CourseTable.id, courseId));

        if (courseRows.length === 0) {
            return NextResponse.json(
                { error: "Course not found" },
                { status: 404 }
            );
        }

        const result = await db
            .insert(EnrolledCourseTable)
            .values({
                courseId,
                userId: email,
                xpEarned: 0,
            })
            .onConflictDoNothing()
            .returning();

        // Already enrolled — return the existing enrollment instead of creating a duplicate
        if (result.length === 0) {
            const existing = await db
                .select()
                .from(EnrolledCourseTable)
                .where(
                    and(
                        eq(EnrolledCourseTable.courseId, courseId),
                        eq(EnrolledCourseTable.userId, email)
                    )
                );
            return NextResponse.json(existing);
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error("Failed to enroll in course:", error);
        return NextResponse.json(
            { error: "Could not enroll in course" },
            { status: 500 }
        );
    }
}
