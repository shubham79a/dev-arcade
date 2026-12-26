"use client"

import { createContext, useContext } from "react";
import type { Course } from "@/types/course";

export type CoursesContextValue = {
    courses: Course[];
    loading: boolean;
    refreshCourses: () => Promise<void>;
};

export const CoursesContext = createContext<CoursesContextValue>({
    courses: [],
    loading: true,
    refreshCourses: async () => { },
});

export const useCourses = () => useContext(CoursesContext);
