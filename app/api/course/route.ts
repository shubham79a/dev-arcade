import { db } from "@/config/db";
import {
  CompletedExerciseTable,
  CourseChaptersTable,
  CourseTable,
  EnrolledCourseTable,
  ExerciseTable,
} from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get("courseid");

    // 1. Public course catalog (no auth lookup needed)
    if (!courseId) {
      const result = await db
        .select()
        .from(CourseTable)
        .orderBy(asc(CourseTable.id));
      return NextResponse.json({ result });
    }

    // 2. Single course details
    if (courseId !== "enrolled") {
      const courseIdNum = Number(courseId);
      if (!Number.isInteger(courseIdNum) || courseIdNum <= 0) {
        return NextResponse.json({ error: "Invalid course ID" }, { status: 400 });
      }

      const [user, courseRows, chapterRows, exerciseRows] = await Promise.all([
        currentUser().catch(() => null),
        db.select().from(CourseTable).where(eq(CourseTable.id, courseIdNum)),
        db
          .select()
          .from(CourseChaptersTable)
          .where(eq(CourseChaptersTable.courseId, courseIdNum))
          .orderBy(asc(CourseChaptersTable.orderIndex)),
        db
          .select({
            id: ExerciseTable.id,
            chapterId: ExerciseTable.chapterId,
            name: ExerciseTable.name,
            slug: ExerciseTable.slug,
            xp: ExerciseTable.xp,
            difficulty: ExerciseTable.difficulty,
            orderIndex: ExerciseTable.orderIndex,
          })
          .from(ExerciseTable)
          .where(eq(ExerciseTable.courseId, courseIdNum))
          .orderBy(asc(ExerciseTable.orderIndex)),
      ]);

      if (courseRows.length === 0) {
        return NextResponse.json({ error: "Course not found" }, { status: 404 });
      }

      const userEmail = user?.primaryEmailAddress?.emailAddress;

      const [enrolledCourse, completedExercises] = userEmail
        ? await Promise.all([
            db
              .select()
              .from(EnrolledCourseTable)
              .where(
                and(
                  eq(EnrolledCourseTable.courseId, courseIdNum),
                  eq(EnrolledCourseTable.userId, userEmail)
                )
              ),
            db
              .select()
              .from(CompletedExerciseTable)
              .where(
                and(
                  eq(CompletedExerciseTable.courseId, courseIdNum),
                  eq(CompletedExerciseTable.userId, userEmail)
                )
              )
              .orderBy(
                desc(CompletedExerciseTable.courseId),
                desc(CompletedExerciseTable.exerciseId)
              ),
          ])
        : [[], []];

      const exercisesByChapter = new Map<number, typeof exerciseRows>();
      for (const ex of exerciseRows) {
        const list = exercisesByChapter.get(ex.chapterId) ?? [];
        list.push(ex);
        exercisesByChapter.set(ex.chapterId, list);
      }

      const chaptersWithExercises = chapterRows.map((ch) => ({
        ...ch,
        exercises: exercisesByChapter.get(ch.id) ?? [],
      }));

      return NextResponse.json({
        ...courseRows[0],
        chapters: chaptersWithExercises,
        userEnrolled: enrolledCourse.length > 0,
        courseEnrolledInfo: enrolledCourse[0],
        completedExercises,
      });
    }

    // 3. Enrolled courses summary for authenticated user
    const user = await currentUser();
    const userEmail = user?.primaryEmailAddress?.emailAddress;

    if (!userEmail) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const enrolledCourses = await db
      .select()
      .from(EnrolledCourseTable)
      .where(eq(EnrolledCourseTable.userId, userEmail));

    if (enrolledCourses.length === 0) {
      return NextResponse.json([]);
    }

    const courseIds = enrolledCourses.map((c) => c.courseId);

    const [courses, allExercises, completed] = await Promise.all([
      db.select().from(CourseTable).where(inArray(CourseTable.id, courseIds)),
      db
        .select({
          id: ExerciseTable.id,
          courseId: ExerciseTable.courseId,
        })
        .from(ExerciseTable)
        .where(inArray(ExerciseTable.courseId, courseIds)),
      db
        .select({
          courseId: CompletedExerciseTable.courseId,
          exerciseId: CompletedExerciseTable.exerciseId,
        })
        .from(CompletedExerciseTable)
        .where(
          and(
            inArray(CompletedExerciseTable.courseId, courseIds),
            eq(CompletedExerciseTable.userId, userEmail)
          )
        ),
    ]);

    const formattedResult = courses.map((course) => {
      const courseEnrollInfo = enrolledCourses.find(
        (e) => e.courseId === course.id
      );
      const totalExercises = allExercises.filter(
        (ex) => ex.courseId === course.id
      ).length;
      const completedExercises = completed.filter(
        (cx) => cx.courseId === course.id
      ).length;

      return {
        courseId: course.id,
        title: course.title,
        bannerImage: course.bannerImage,
        totalExercises,
        completedExercises,
        xpEarned: courseEnrollInfo?.xpEarned || 0,
        level: course.level,
      };
    });

    return NextResponse.json(formattedResult);
  } catch (error) {
    console.error("Failed to fetch course data:", error);
    return NextResponse.json(
      { error: "Failed to load course data" },
      { status: 500 }
    );
  }
}
