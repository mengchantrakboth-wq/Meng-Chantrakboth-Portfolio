import {
  SiPhp, SiLaravel, SiSpringboot, SiC, SiCplusplus, SiHtml5, SiCss,
  SiJavascript, SiReact, SiTailwindcss, SiBootstrap, SiMysql,
  SiPostgresql, SiGit, SiGithub, SiDocker,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { TbApi, TbArrowsExchange, TbDatabaseCog, TbServer2, TbLayoutGrid, TbDatabase } from 'react-icons/tb'

import Reveal from './Reveal'
import SectionHead from './SectionHead'
import LanguagesPanel from './Languages'

const skillGroups = [
  {
    title: 'Backend Development',
    description: 'Server-side applications and REST APIs.',
    icon: TbServer2,
    accent: '#8b93ff',
    skills: [
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'Java', icon: FaJava, color: '#F89820' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'C', icon: SiC, color: '#A8B9CC' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'REST API', icon: TbApi, color: '#8b93ff' },
    ],
  },
  {
    title: 'Frontend Development',
    description: 'Responsive, interactive user interfaces.',
    icon: TbLayoutGrid,
    accent: '#5eead4',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
      { name: 'Ajax', icon: TbArrowsExchange, color: '#5eead4' },
    ],
  },
  {
    title: 'Database & Tools',
    description: 'Data, version control, and tooling.',
    icon: TbDatabase,
    accent: '#f472b6',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: 'var(--black)' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Database Design', icon: TbDatabaseCog, color: '#f472b6' },
    ],
  },
]

function SkillGroup({ group }) {
  const GroupIcon = group.icon

  return (
    <article className="skill-card relative h-full overflow-hidden rounded-[var(--r)] border border-[var(--line)] p-6 shadow-[var(--shadow)] backdrop-blur-[18px] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--line-strong)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7">
      <div className="flex items-start gap-3.5">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--skill-chip-bg)]"
          style={{ color: group.accent }}
        >
          <GroupIcon size={23} strokeWidth={1.7} aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <h3 className="font-[family-name:var(--font-heading)] text-[1.18rem] font-semibold tracking-[0.01em]">
            {group.title}
          </h3>
          <p className="mt-1 text-[14.5px] leading-relaxed text-[color:var(--muted)]">
            {group.description}
          </p>
        </div>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-2">
        {group.skills.map(({ name, icon: Icon, color }) => (
          <li
            key={name}
            className="skill-item flex items-center gap-2.5 rounded-xl border border-[var(--line)] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-strong)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <Icon
              size={19}
              style={{ color }}
              className="shrink-0"
              aria-hidden="true"
            />
            <span className="truncate text-[14px] font-medium text-[color:var(--muted)]">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <SectionHead
        eyebrow="SKILLS & LANGUAGES"
        title="TECHNICAL SKILLS"
        sub="The languages, frameworks, and tools I have studied, practiced, and used throughout my software development journey."
      />

      <div className="mb-12">
        <h3 className="skill-subhead">Programming Languages</h3>
        <LanguagesPanel />
      </div>

      <div>
        <h3 className="skill-subhead">Frameworks &amp; Tools</h3>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.12} className="h-full">
              <SkillGroup group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
