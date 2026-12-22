import { GraduationCap, Briefcase } from 'lucide-react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { container, section } from '../lib/ui'

const education = [
  {
    title: 'Bachelor of Computer Science',
    place: 'Royal University of Phnom Penh (RUPP)',
    period: '2025 – Present',
    text: 'Studying computer science with a focus on programming, software development, database systems, networking, data structures, and application development.',
  },
  {
    title: 'Bachelor of Arts in Teaching English as a Second Language (TSOL)',
    place: 'Faculty of Pali, Sanskrit and Foreign Languages (PSBU)',
    period: '2025 – Present',
    text: 'Studying English language skills, communication, academic reading, and writing.',
  },
  {
    title: 'High School Diploma – Science',
    place: 'Chea Sim Santhormok High School',
    period: 'Graduated 2024',
    text: 'Completed high school education in the Science program.',
  },
]

const experience = [
  {
    title: 'Web Developer Intern',
    place: 'ETEC Center',
    period: '2026',
    text: 'Completed practical backend development training using Laravel, RESTful APIs, database integration, and collaborative software development.',
  },
  {
    title: 'Software Development Trainee',
    place: 'ETEC Center',
    period: '2025 – 2026',
    text: 'Completed hands-on programming training covering C/C++, Java, HTML, CSS, JavaScript, React, PHP, MySQL, AJAX, and Laravel.',
  },
  {
    title: 'Web Developer – Personal & Team Projects',
    place: 'Academic and Collaborative Projects',
    period: '2025 – Present',
    text: 'Built backend applications and RESTful APIs using Laravel and Spring Boot. Practiced database design, PostgreSQL, MySQL, Docker, Git, API validation, JPA relationships, and application architecture.',
  },
]

function Column({ icon: Icon, heading, items, delay }) {
  return (
    <Reveal delay={delay}>
      <h3 className="mb-6 flex items-center gap-3.5 font-heading text-[1.25rem]">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-icon-border bg-icon text-accent">
          <Icon size={22} />
        </span>
        {heading}
      </h3>

      <div className="grid gap-5 border-l border-line pl-7 max-[760px]:pl-6">
        {items.map((it) => (
          <article
            key={it.title + it.period}
            className="relative rounded-card border border-line bg-glass px-6 py-5 shadow-soft backdrop-blur-[16px] transition-[transform,border-color,background] duration-300 before:absolute before:left-[-35px] before:top-7 before:h-[11px] before:w-[11px] before:rounded-full before:bg-accent before:shadow-[0_0_0_4px_var(--white),0_0_12px_rgba(139,147,255,0.8)] before:content-[''] hover:translate-x-1.5 hover:border-line-strong hover:bg-glass-strong max-[760px]:p-[18px] max-[760px]:before:left-[-31px]"
          >
            <span className="font-mono text-[0.78rem] font-medium tracking-[0.06em] text-accent">{it.period}</span>
            <h4 className="mb-0.5 mt-1 font-heading text-[1.05rem]">{it.title}</h4>
            <span className="font-body text-[0.95rem] text-muted">{it.place}</span>
            <p className="mt-2.5 font-body text-[0.95rem] leading-[1.7] text-muted">{it.text}</p>
          </article>
        ))}
      </div>
    </Reveal>
  )
}

export default function Resume() {
  return (
    <section id="resume" className={`${section} ${container}`}>
      <SectionHead
        eyebrow="RESUME"
        title="EDUCATION & EXPERIENCE"
        sub="My academic background, technical training, and development journey."
      />

      <div className="grid grid-cols-2 gap-10 max-[960px]:gap-7 max-[760px]:grid-cols-1 max-[760px]:gap-9">
        <Column icon={GraduationCap} heading="Education" items={education} />

        <Column
          icon={Briefcase}
          heading="Experience & Training"
          items={experience}
          delay={0.12}
        />
      </div>
    </section>
  )
}
