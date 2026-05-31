import Section from "@/components/Section";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="group/list">
        {education.map((item) => (
          <li key={item.institution} className="mb-6 last:mb-0">
            <div className="group relative grid gap-4 rounded-2xl transition-all sm:grid-cols-8 sm:gap-8 lg:p-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-2xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-surface lg:group-hover:shadow-card" />

              <p className="z-10 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-3">
                {item.location}
              </p>

              <div className="z-10 sm:col-span-5">
                <h3 className="font-semibold leading-snug text-ink">
                  {item.institution}
                </h3>
                <p className="mt-1 text-sm leading-normal text-graphite">
                  {item.degree}
                </p>
                {item.detail && (
                  <p className="mt-1 text-sm leading-normal text-slate">
                    {item.detail}
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
