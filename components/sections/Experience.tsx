import Section from "@/components/Section";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="group/list">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="mb-8 last:mb-0">
            <div className="group relative grid gap-4 rounded-2xl transition-all sm:grid-cols-8 sm:gap-8 lg:p-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-2xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-surface lg:group-hover:shadow-card" />

              <header className="z-10 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-3">
                {job.period}
              </header>

              <div className="z-10 sm:col-span-5">
                <h3 className="font-semibold leading-snug text-ink">
                  {job.role}
                  <span className="text-graphite">
                    {" "}
                    · <span className="inline-block text-ink">{job.company}</span>
                  </span>
                </h3>

                <ul className="mt-3 space-y-2">
                  {job.bullets.map((bullet, index) => (
                    <li
                      key={index}
                      className="relative pl-5 text-sm leading-relaxed text-graphite"
                    >
                      <span
                        className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-slate-light"
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
