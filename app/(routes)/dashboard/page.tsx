"use client"

import React, { useEffect, useState } from "react";
import axios from "axios";
import type { EnrolledCourseInfo } from "@/types/course";
import EnrolledCourses from "./_components/EnrolledCourses";
import ExploreMore from "./_components/ExploreMore";
import InviteFriend from "./_components/InviteFriend";
import UpgradeToPro from "./_components/UpgradeToPro";
import UserStatus from "./_components/UserStatus";
import WelcomeBanner from "./_components/WelcomeBanner";
import ExploreMoreCourses from "./_components/ExploreMoreCourses";

function Dashboard() {
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourseInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      setLoading(true);
      try {
        const result = await axios.get<EnrolledCourseInfo[]>("/api/course?courseid=enrolled");
        setEnrolledCourses(result.data ?? []);
      } catch {
        setEnrolledCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEnrolledCourses();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
        {/* Main Column */}
        <div className="space-y-8 lg:col-span-2">
          <WelcomeBanner />
          <EnrolledCourses courses={enrolledCourses} loading={loading} />
          <ExploreMoreCourses />
          <ExploreMore />
        </div>

        {/* Sidebar */}
        <div className="space-y-6 lg:col-span-1">
          <UserStatus enrolledCourses={enrolledCourses} />
          <UpgradeToPro />
          <InviteFriend />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
