import { db } from "@/config/db";
import {
    CompletedExerciseTable,
    CourseChaptersTable,
    CourseTable,
    EnrolledCourseTable,
    ExerciseTable,
} from "@/config/schema";
import { FREE_CHAPTERS, PRO_PLAN } from "@/lib/premium";
import { parseJsonBody, parsePositiveInt } from "@/lib/validation";
import { auth, currentUser } from "@clerk/nextjs/server";
import { and, asc, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const [user, authState, body] = await Promise.all([
            currentUser(),
            auth(),
            parseJsonBody<{
                courseId?: unknown;
                chapterId?: unknown;
                exerciseId?: unknown;
            }>(req),
        ]);

        const email = user?.primaryEmailAddress?.emailAddress;
        if (!email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const courseIdNum = parsePositiveInt(body?.courseId);
        const chapterIdNum = parsePositiveInt(body?.chapterId);
        const exerciseSlug =
            typeof body?.exerciseId === "string" ? body.exerciseId.trim() : "";

        if (!courseIdNum || !chapterIdNum || !exerciseSlug) {
            return NextResponse.json(
                { error: "Missing or invalid courseId, chapterId, or exerciseId" },
                { status: 400 }
            );
        }

        const [
            enrolledCourse,
            courseInfo,
            allChapters,
            exerciseResult,
            completedExercise,
            chapterExercises,
        ] = await Promise.all([
            db
                .select({ id: EnrolledCourseTable.id })
                .from(EnrolledCourseTable)
                .where(
                    and(
                        eq(EnrolledCourseTable.courseId, courseIdNum),
                        eq(EnrolledCourseTable.userId, email)
                    )
                ),
            db
                .select({ editorType: CourseTable.editorType })
                .from(CourseTable)
                .where(eq(CourseTable.id, courseIdNum)),
            db
                .select()
                .from(CourseChaptersTable)
                .where(eq(CourseChaptersTable.courseId, courseIdNum))
                .orderBy(asc(CourseChaptersTable.orderIndex)),
            db
                .select()
                .from(ExerciseTable)
                .where(
                    and(
                        eq(ExerciseTable.courseId, courseIdNum),
                        eq(ExerciseTable.chapterId, chapterIdNum),
                        eq(ExerciseTable.slug, exerciseSlug)
                    )
                ),
            db
                .select()
                .from(CompletedExerciseTable)
                .where(
                    and(
                        eq(CompletedExerciseTable.courseId, courseIdNum),
                        eq(CompletedExerciseTable.chapterId, chapterIdNum),
                        eq(CompletedExerciseTable.userId, email)
                    )
                ),
            db
                .select({
                    id: ExerciseTable.id,
                    name: ExerciseTable.name,
                    slug: ExerciseTable.slug,
                    xp: ExerciseTable.xp,
                    difficulty: ExerciseTable.difficulty,
                    orderIndex: ExerciseTable.orderIndex,
                })
                .from(ExerciseTable)
                .where(
                    and(
                        eq(ExerciseTable.courseId, courseIdNum),
                        eq(ExerciseTable.chapterId, chapterIdNum)
                    )
                )
                .orderBy(asc(ExerciseTable.orderIndex)),
        ]);

        if (enrolledCourse.length === 0) {
            return NextResponse.json(
                { error: "Please enroll in the course first", enrolled: false },
                { status: 403 }
            );
        }

        const targetChapter = allChapters.find((ch) => ch.id === chapterIdNum);
        if (
            courseInfo.length === 0 ||
            !targetChapter ||
            exerciseResult.length === 0
        ) {
            return NextResponse.json(
                { error: "Exercise not found" },
                { status: 404 }
            );
        }

        const hasPro = authState.has({ plan: PRO_PLAN });
        if (!hasPro) {
            const earlierCount = allChapters.filter(
                (ch) => ch.orderIndex < targetChapter.orderIndex
            ).length;
            if (earlierCount >= FREE_CHAPTERS) {
                return NextResponse.json(
                    { error: "Upgrade to Pro to unlock this chapter", premium: true },
                    { status: 402 }
                );
            }
        }

        return NextResponse.json({
            ...targetChapter,
            exercises: chapterExercises,
            exerciseData: exerciseResult[0],
            completedExercise,
            editorType: courseInfo[0].editorType,
        });
    } catch (error) {
        console.error("Failed to fetch exercise details:", error);
        return NextResponse.json(
            { error: "Failed to load exercise" },
            { status: 500 }
        );
    }
}
