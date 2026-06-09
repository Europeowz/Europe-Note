import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { courses, dayLabels, courseColors } from "@/data/schedule";

const periodSlots = Array.from({ length: 8 }, (_, i) => i + 1);

function getCourseColor(index: number): string {
  return courseColors[index % courseColors.length];
}

export default function ScheduleSection() {
  return (
    <section id="schedule" className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 my-24 lg:my-52">
      <ScrollReveal>
        <SectionHeading
          title="课程表 / Schedule"
          subtitle="天津理工大学 · 计算机科学与技术"
          action={
            <Link
              href="/schedule"
              className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-all hover:bg-ink/80 hover:shadow-md"
            >
              查看完整 →
            </Link>
          }
        />
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition-shadow duration-500 hover:shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-black/5 bg-surface-card">
                  <th className="w-16 px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    节次
                  </th>
                  {dayLabels.slice(0, 5).map((day) => (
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
                {periodSlots.map((period) => (
                  <tr
                    key={period}
                    className="border-b border-black/5 transition-colors last:border-0 hover:bg-surface-warm/50"
                  >
                    <td className="px-4 py-3 text-xs font-medium text-ink-muted">
                      第{period}节
                    </td>
                    {[1, 2, 3, 4, 5].map((day) => {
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
                              className={`mx-auto rounded-lg border px-3 py-2 text-xs transition-transform duration-300 hover:scale-105 ${getCourseColor(
                                courses.indexOf(course)
                              )}`}
                            >
                              <p className="font-semibold">{course.name}</p>
                              <p className="mt-0.5 opacity-70">{course.location}</p>
                            </div>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-ink-light">
          完整课程表含周末及全部节次 →{" "}
          <Link
            href="/schedule"
            className="font-medium text-orange-400 transition-colors hover:text-orange-500 hover:underline"
          >
            /schedule
          </Link>
        </p>
      </ScrollReveal>
    </section>
  );
}
