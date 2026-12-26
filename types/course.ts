export type UserDetail = {
    id: number;
    name: string;
    email: string;
    points: number;
    subscription: string | null;
};

export type ExerciseSummary = {
    id: number;
    name: string;
    slug: string;
    xp: number;
    difficulty: string;
    orderIndex: number;
};

export type Chapter = {
    id: number;
    courseId: number;
    orderIndex: number;
    desc: string | null;
    name: string;
    exercises: ExerciseSummary[];
};

export type CourseEnrolledInfo = {
    id?: number;
    courseId?: number;
    userId?: string;
    xpEarned: number | null;
    enrolledDate: string | Date | null;
};

export type CompletedExerciseRecord = {
    id: number;
    chapterId: number;
    exerciseId: number;
    courseId: number;
    userId?: string;
    completedDate?: string | Date | null;
    usedHint: boolean | null;
    xpAwarded: number | null;
};

export type Course = {
    id: number;
    title: string;
    desc: string;
    bannerImage: string;
    level: string | null;
    tags: string | null;
    editorType?: string | null;
    chapters?: Chapter[];
    userEnrolled?: boolean;
    courseEnrolledInfo?: CourseEnrolledInfo;
    completedExercises?: CompletedExerciseRecord[];
};

export type ExerciseFileEntry = {
    code: string;
    active?: boolean;
    hidden?: boolean;
    readOnly?: boolean;
};

export type ExerciseFileMap = Record<string, ExerciseFileEntry | string>;

export type ExerciseData = {
    id: number;
    courseId: number;
    chapterId: number;
    slug: string;
    name: string;
    xp: number;
    difficulty: string;
    hintXpPenalty: number | null;
    content: string | null;
    task: string | null;
    hint: string | null;
    starterCode: ExerciseFileMap | null;
    validationRegex: string | null;
    expectedOutput: string | null;
};

export type CourseExercise = {
    id: number;
    courseId: number;
    desc: string | null;
    name: string;
    editorType: string | null;
    exercises: ExerciseSummary[];
    exerciseData: ExerciseData;
    completedExercise: CompletedExerciseRecord[];
};

export type EnrolledCourseInfo = {
    bannerImage: string;
    courseId: number;
    completedExercises: number;
    level: string | null;
    title: string;
    totalExercises: number;
    xpEarned: number;
};
