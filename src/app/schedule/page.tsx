import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  courses,
  dayLabels,
  periodLabels,
  courseColors,
  semesterInfo,
} from "@/data/schedule";

export const metadata: Metadata = {
  title: "课程表 | Europe",
  description: "天津理工大学课程表",
};

const allDays = [1, 2, 3, 4, 5, 6, 7] as const;

function getCourseColor(index: number): string {
  return courseColors[index % courseColors.length];
}

function getCoursesForDay(day: number) {
  return courses
    .filter((c) => c.dayOfWeek === day)
    .sort((a, b) => a.startPeriod - b.startPeriod);
}

export default function SchedulePage() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pt-28 pb-16 lg:px-8">
      <SectionHeading
        title="课程表"
        subtitle={`${semesterInfo.year} ${semesterInfo.semester} · ${semesterInfo.school} ${semesterInfo.department}`}
      />

      {/* Desktop timetable */}
      <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 bg-surface-card">
                <th className="w-16 px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  节次
                </th>
                {dayLabels.map((day) => (
                  <th
                    key={day}
                    className="px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periodLabels.map((label, idx) => {
                const period = idx + 1;
                return (
                  <tr
                    key={period}
                    className="border-b border-black/5 transition-colors last:border-0 hover:bg-surface-warm/50"
                  >
                    <td className="px-4 py-3 text-xs font-medium text-ink-muted">
                      <span className="hidden sm:inline">{label.replace("\n", " ")}</span>
                      <span className="sm:hidden">第{period}节</span>
                    </td>
                    {allDays.map((day) => {
                      const course = courses.find(
                        (c) =>
                          c.dayOfWeek === day &&
                          c.startPeriod <= period &&
                          c.endPeriod >= period
                      );
                      const isFirstPeriod = course && course.startPeriod === period;
                      return (
                        <td key={day} className="px-1.5 py-1 text-center">
                          {isFirstPeriod && course ? (
                            <div
                              className={`mx-auto rounded-lg border px-3 py-2.5 text-xs leading-tight transition-transform duration-300 hover:scale-105 ${getCourseColor(
                                courses.indexOf(course)
                              )}`}
                            >
                              <p className="font-semibold">{course.name}</p>
                              <p className="mt-0.5 opacity-70">{course.location}</p>
                              {course.teacher && (
                                <p className="mt-0.5 opacity-50">{course.teacher}</p>
                              )}
                            </div>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile-friendly list */}
      <div className="mt-8 space-y-6 md:hidden">
        <h3 className="text-lg font-semibold tracking-tight text-ink">按日查看</h3>
        {allDays.map((day) => {
          const dayCourses = getCoursesForDay(day);
          if (dayCourses.length === 0) return null;
          return (
            <div
              key={day}
              className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
            >
              <div className="border-b border-black/5 bg-surface-card px-5 py-3">
                <h4 className="font-semibold text-ink">{dayLabels[day - 1]}</h4>
              </div>
              <div className="space-y-2 p-4">
                {dayCourses.map((course) => (
                  <div
                    key={course.id}
                    className={`rounded-lg border px-4 py-3 text-sm transition-transform duration-300 hover:scale-[1.02] ${getCourseColor(
                      courses.indexOf(course)
                    )}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{course.name}</span>
                      <span className="text-xs opacity-70">
                        {course.startPeriod}-{course.endPeriod}节
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs opacity-70">
                      {course.location}
                      {course.teacher && ` · ${course.teacher}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-ink-light">
        可以编辑{" "}
        <code className="rounded-lg bg-surface-card px-1.5 py-0.5 font-mono text-xs">
          src/data/schedule.ts
        </code>{" "}
        来更新课程信息
      </p>
    </div>
  );
}
