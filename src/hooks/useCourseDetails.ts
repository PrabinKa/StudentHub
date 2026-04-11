import { useEffect, useMemo } from "react";
import { useCourseStore } from "../store/useCourseStore";
import { useStudentStore } from "../store/useStudentStore";

export const useCourseDetails = (courseId: string) => {
  const { courseStudents, loading, fetchCourseStudents } = useCourseStore();
  const { courses } = useStudentStore();

  const courseMap = useMemo(
    () => new Map(courses.map((c) => [c.id, c])),
    [courses],
  );

  useEffect(() => {
    fetchCourseStudents(courseId);
  }, []);

  return {
    courseStudents,
    courseMap,
    loading,
  };
};
