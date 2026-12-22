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
import { container, section } from '../lib/ui'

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

const subhead =
  "mb-[18px] flex items-center gap-3 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-muted after:h-px after:flex-1 after:bg-line after:content-['']"

function SkillGroup({ group }) {
  const GroupIcon = group.icon

  return (
    <article className="relative h-full overflow-hidden rounded-card border border-line bg-skill-card p-6 shadow-soft backdrop-blur-[18px] transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:bg-skill-card-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-[480px]:p-5 sm:p-7">
      <div className="flex items-start gap-3.5 max-[480px]:gap-[11px]">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-skill-chip max-[480px]:h-10 max-[480px]:w-10"
          style={{ color: group.accent }}
        >
          <GroupIcon size={23} strokeWidth={1.7} aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <h3 className="font-heading text-[1.08rem] font-semibold tracking-[0.01em] max-[480px]:text-[0.95rem]">
            {group.title}
          </h3>
          <p className="mt-1 text-[14.5px] leading-relaxed text-muted max-[480px]:text-[0.8rem]">
            {group.description}
          </p>
        </div>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-2 max-[480px]:gap-2">
        {group.skills.map(({ name, icon: Icon, color }) => (
          <li
            key={name}
            className="flex items-center gap-2.5 rounded-xl border border-line bg-transparent px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-skill-chip motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-[480px]:px-[11px] max-[480px]:py-2.5"
          >
            <Icon
              size={19}
              style={{ color }}
              className="shrink-0"
              aria-hidden="true"
            />
            <span className="truncate text-[14px] font-medium text-muted max-[480px]:text-[0.8rem]">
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
    <section id="skills" className={`${section} ${container}`}>
      <SectionHead
        eyebrow="SKILLS & LANGUAGES"
        title="TECHNICAL SKILLS"
        sub="The languages, frameworks, and tools I have studied, practiced, and used throughout my software development journey."
      />

      <div className="mb-12">
        <h3 className={subhead}>Programming Languages</h3>
        <LanguagesPanel />
      </div>

      <div>
        <h3 className={subhead}>Frameworks &amp; Tools</h3>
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
