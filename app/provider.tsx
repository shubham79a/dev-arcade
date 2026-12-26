"use client"

import React, { useCallback, useEffect, useState } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import { UserDetailContext } from "@/context/UserDetailContext";
import { CoursesContext } from "@/context/CoursesContext";
import type { Course, UserDetail } from "@/types/course";
import Header from "./_components/Header";
import Footer from "./_components/Footer";

function Provider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const { user, isLoaded } = useUser();
  const [userDetail, setUserDetail] = useState<UserDetail | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);

  const refreshUserDetail = useCallback(async () => {
    if (!user) {
      setUserDetail(null);
      return;
    }
    try {
      const result = await axios.post<UserDetail>("/api/user", {});
      setUserDetail(result.data);
    } catch (error) {
      console.error("Failed to load user profile", error);
    }
  }, [user]);

  const refreshCourses = useCallback(async () => {
    setCoursesLoading(true);
    try {
      const result = await axios.get<{ result: Course[] }>("/api/course");
      setCourses(result.data.result ?? []);
    } catch (error) {
      console.error("Failed to load courses", error);
    } finally {
      setCoursesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    if (user) {
      refreshUserDetail();
    } else {
      setUserDetail(null);
    }
  }, [isLoaded, user, refreshUserDetail]);

  useEffect(() => {
    refreshCourses();
  }, [refreshCourses]);

  return (
    <NextThemesProvider {...props}>
      <UserDetailContext.Provider
        value={{ userDetail, setUserDetail, refreshUserDetail }}
      >
        <CoursesContext.Provider
          value={{ courses, loading: coursesLoading, refreshCourses }}
        >
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </CoursesContext.Provider>
      </UserDetailContext.Provider>
    </NextThemesProvider>
  );
}

export default Provider;
