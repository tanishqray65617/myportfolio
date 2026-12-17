import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  SKILLS_GROUPS,
} from '../data/portfolio';

export function SkillsAchievementsSection() {
  return (
    <section
      id="skills"
      aria-label="Skills and achievements"
      className="border-t border-white/12 bg-[#0C0C0C] px-[var(--gutter)] py-[clamp(5rem,12vh,9rem)] text-[#E8E8E8]"
    >
      {/* Skills Presentation */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-3">
          <span className="block font-[var(--font-mono)] text-[var(--text-micro)] uppercase tracking-[0.2em] text-[#E8E8E8]/50">
            05 / Capabilities
          </span>
          <h2
            className="m-0 mt-3 font-[var(--font-grotesk)] font-normal tracking-[-0.03em] text-[#E8E8E8]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Skills &amp; Credentials
          </h2>
        </div>

        <div className="lg:col-span-9">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {SKILLS_GROUPS.map((group) => (
              <div key={group.category} className="border-t border-white/15 pt-4">
                <h3 className="m-0 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#E8E8E8]/55">
                  {group.category}
                </h3>
                <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="font-[var(--font-grotesk)] text-sm text-[#E8E8E8]/85"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="mt-16 border-t border-white/15 pt-8">
            <h3 className="m-0 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#E8E8E8]/50">
              Honors &amp; National Ranks
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ACHIEVEMENTS_DATA.map((ach) => (
                <div key={ach.title} className="flex flex-col gap-1">
                  <span className="font-[var(--font-mono)] text-[11px] text-[#E8E8E8]/45">
                    {ach.year}
                  </span>
                  <span className="font-[var(--font-grotesk)] text-base font-medium text-[#E8E8E8]">
                    {ach.title}
                  </span>
                  <span className="font-[var(--font-grotesk)] text-sm leading-[1.5] text-[#E8E8E8]/65">
                    {ach.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-16 border-t border-white/15 pt-8">
            <h3 className="m-0 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#E8E8E8]/50">
              Licenses &amp; Certifications
            </h3>
            <ul className="m-0 mt-6 list-none divide-y divide-white/10 p-0">
              {CERTIFICATIONS_DATA.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-wrap items-baseline justify-between gap-4 py-3.5"
                >
                  <div>
                    <span className="font-[var(--font-grotesk)] text-sm font-medium text-[#E8E8E8]">
                      {cert.title}
                    </span>
                    <span className="ml-3 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E8E8E8]/50">
                      {cert.issuer}
                    </span>
                  </div>
                  <span className="font-[var(--font-mono)] text-[11px] text-[#E8E8E8]/45">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
