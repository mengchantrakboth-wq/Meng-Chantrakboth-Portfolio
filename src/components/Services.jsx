import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { container, section } from '../lib/ui'
import { Server, Monitor, Database, Code2, AppWindow, Lightbulb } from 'lucide-react'

const services = [
  {
    icon: Server,
    title: 'WEB DEVELOPMENT',
    text: 'Building reliable and scalable web applications using Java, Spring Boot, Laravel and modern web technologies.',
  },
  {
    icon: Monitor,
    title: 'FRONTEND DEVELOPMENT',
    text: 'Creating responsive and user-friendly interfaces with React.js, using reusable components, clean layouts and smooth navigation.',
  },
  {
    icon: Database,
    title: 'DATABASE MANAGEMENT',
    text: 'Designing, managing and optimizing relational databases using PostgreSQL and MySQL for efficient data storage and retrieval.',
  },
  {
    icon: Code2,
    title: 'REST API DEVELOPMENT',
    text: 'Developing secure and well-structured RESTful APIs with authentication, validation, error handling and seamless frontend integration.',
  },
  {
    icon: AppWindow,
    title: 'DESKTOP APPLICATIONS',
    text: 'Developing practical desktop applications with Java Swing, applying object-oriented programming to manage everyday business tasks.',
  },
  {
    icon: Lightbulb,
    title: 'PROBLEM ANALYSIS',
    text: 'Analyzing requirements, breaking complex problems into smaller tasks and planning clear, practical solutions before building.',
  },
]

export default function Services() {
  return (
    <section id="services" className={`${section} ${container}`}>
      <SectionHead eyebrow="SERVICES" title="WHAT I DO" sub="Turning creative ideas into digital experiences." />

      <div className="grid grid-cols-3 gap-6 max-[960px]:grid-cols-2 max-[760px]:grid-cols-1">
        {services.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.12} className="h-full">
            <article className="group relative h-full overflow-hidden rounded-card border border-line bg-glass px-7 pb-8 pt-[30px] shadow-soft backdrop-blur-[18px] transition-[border-color,background,box-shadow] duration-[400ms] hover:border-line-strong hover:bg-glass-strong hover:shadow-[0_30px_64px_-34px_rgba(0,0,0,0.9),0_0_0_1px_rgba(139,147,255,0.1)]">
              <span
                className="pointer-events-none absolute -left-[30%] -top-[40%] bottom-[40%] right-[40%] bg-[radial-gradient(circle,rgba(139,147,255,0.22),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between">
                <span className="grid h-[54px] w-[54px] place-items-center rounded-[15px] border border-icon-border bg-icon text-accent transition-colors duration-[400ms] group-hover:border-accent-2 group-hover:text-accent-2">
                  <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="font-mono text-[0.8rem] tracking-[0.1em] text-muted opacity-65" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="relative mb-2.5 mt-6 font-heading text-[1.1rem] tracking-[0.03em]">{title}</h3>
              <p className="relative font-body text-base leading-[1.75] text-muted">{text}</p>

              <span
                className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[linear-gradient(90deg,var(--accent),var(--accent-2))] transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
