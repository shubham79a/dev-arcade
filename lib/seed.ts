import { db } from "@/config/db";
import {
    CourseChaptersTable,
    CourseTable,
    ExerciseTable,
} from "@/config/schema";
import { getCourseIdParam, requireAdmin } from "@/lib/admin";
import { and, asc, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export type SeedCourseConfig = {
    title: string;
    desc: string;
    bannerImage: string;
    level: string;
    tags: string;
    editorType: string;
};

export type SeedChapterInput = {
    id: number;
    name: string;
    desc: string;
};

export type SeedExerciseInput = {
    courseId: number;
    chapterId: number;
    slug: string;
    name: string;
    xp: number;
    difficulty: string;
    orderIndex: number;
    content: string | null;
    task: string | null;
    hint: string | null;
    starterCode: unknown;
    validationRegex: string | null;
    expectedOutput: string | null;
    hintXpPenalty: number;
};

type ChapterRow = typeof CourseChaptersTable.$inferSelect;

export async function seedCourseWithChapters(
    course: SeedCourseConfig,
    chapters: SeedChapterInput[],
    label: string
): Promise<NextResponse> {
    const denied = await requireAdmin();
    if (denied) return denied;

    try {
        const existingCourse = await db
            .select({ id: CourseTable.id })
            .from(CourseTable)
            .where(eq(CourseTable.title, course.title));

        let courseId: number;
        if (existingCourse.length > 0) {
            courseId = existingCourse[0].id;
        } else {
            const [inserted] = await db
                .insert(CourseTable)
                .values(course)
                .returning({ id: CourseTable.id });
            courseId = inserted.id;
        }

        for (const chapter of chapters) {
            const existingChapter = await db
                .select({ id: CourseChaptersTable.id })
                .from(CourseChaptersTable)
                .where(
                    and(
                        eq(CourseChaptersTable.courseId, courseId),
                        eq(CourseChaptersTable.orderIndex, chapter.id)
                    )
                );

            if (existingChapter.length > 0) {
                await db
                    .update(CourseChaptersTable)
                    .set({ name: chapter.name, desc: chapter.desc })
                    .where(eq(CourseChaptersTable.id, existingChapter[0].id));
            } else {
                await db.insert(CourseChaptersTable).values({
                    courseId,
                    orderIndex: chapter.id,
                    name: chapter.name,
                    desc: chapter.desc,
                });
            }
        }

        return NextResponse.json({
            message: `${label} course and chapters seeded successfully`,
            courseId,
            chaptersCount: chapters.length,
        });
    } catch (error) {
        console.error(`${label} course seed error:`, error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Seed failed" },
            { status: 500 }
        );
    }
}

type SeedExercisesOptions = {
    req: NextRequest;
    label: string;
    courseTitle: string;
    defaultCourseId: number;
    requiredChapters: number;
    buildExercises: (courseId: number, chapters: ChapterRow[]) => SeedExerciseInput[];
};

export async function seedCourseExercises({
    req,
    label,
    courseTitle,
    defaultCourseId,
    requiredChapters,
    buildExercises,
}: SeedExercisesOptions): Promise<NextResponse> {
    const denied = await requireAdmin();
    if (denied) return denied;

    try {
        // Explicit ?courseId= wins; otherwise resolve by courseTitle, falling back to defaultCourseId
        const queryCourseId = new URL(req.url).searchParams.get("courseId");
        let courseId: number;
        if (queryCourseId) {
            courseId = getCourseIdParam(req, defaultCourseId);
        } else {
            const matched = await db
                .select({ id: CourseTable.id })
                .from(CourseTable)
                .where(eq(CourseTable.title, courseTitle));
            courseId = matched[0]?.id ?? defaultCourseId;
        }

        const chapters = await db
            .select()
            .from(CourseChaptersTable)
            .where(eq(CourseChaptersTable.courseId, courseId))
            .orderBy(asc(CourseChaptersTable.orderIndex));

        if (chapters.length < requiredChapters) {
            return NextResponse.json(
                {
                    error: `Found only ${chapters.length} chapters for course ${courseId}. Run the course seed route first.`,
                },
                { status: 400 }
            );
        }

        const items = buildExercises(courseId, chapters);
        let successCount = 0;
        const errors: string[] = [];

        for (const item of items) {
            try {
                await db
                    .insert(ExerciseTable)
                    .values(item)
                    .onConflictDoUpdate({
                        target: ExerciseTable.slug,
                        set: {
                            courseId: item.courseId,
                            chapterId: item.chapterId,
                            name: item.name,
                            xp: item.xp,
                            difficulty: item.difficulty,
                            orderIndex: item.orderIndex,
                            content: item.content,
                            task: item.task,
                            hint: item.hint,
                            starterCode: item.starterCode,
                            validationRegex: item.validationRegex,
                            expectedOutput: item.expectedOutput,
                            hintXpPenalty: item.hintXpPenalty,
                        },
                    });
                successCount++;
            } catch (err) {
                errors.push(
                    `Failed on ${item.slug}: ${
                        err instanceof Error ? err.message : "Unknown error"
                    }`
                );
            }
        }

        return NextResponse.json({
            message: `${label} exercises seed finished`,
            courseId,
            successCount,
            totalAttempted: items.length,
            errors: errors.length > 0 ? errors : undefined,
        });
    } catch (error) {
        console.error(`${label} exercises seed error:`, error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Seed failed" },
            { status: 500 }
        );
    }
}
