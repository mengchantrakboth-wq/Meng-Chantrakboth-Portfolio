import { motion } from 'framer-motion'
import { SiPhp, SiJavascript, SiC, SiCplusplus } from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { TbSql } from 'react-icons/tb'

import Reveal from './Reveal'

const languages = [
  { name: 'PHP', icon: SiPhp, color: '#777BB4', level: 'Advanced', value: 88 },
  { name: 'Java', icon: FaJava, color: '#F89820', level: 'Advanced', value: 82 },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 'Proficient', value: 78 },
  { name: 'SQL', icon: TbSql, color: '#4479A1', level: 'Proficient', value: 80 },
  { name: 'C', icon: SiC, color: '#A8B9CC', level: 'Intermediate', value: 72 },
  { name: 'C++', icon: SiCplusplus, color: '#00599C', level: 'Intermediate', value: 70 },
]

function LanguageRow({ lang, index }) {
  const Icon = lang.icon

  return (
    <Reveal delay={index * 0.06}>
      <div className="flex items-center gap-3.5 rounded-[14px] px-3 py-3.5 transition-colors duration-[250ms] hover:bg-skill-chip">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-skill-chip"
          style={{ color: lang.color }}
        >
          <Icon size={21} aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-heading text-base font-semibold">
              {lang.name}
            </span>
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-muted">
              {lang.level}
            </span>
          </div>

          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-skill-chip">
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: `${lang.value}%` }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1.1, delay: 0.15 + index * 0.06, ease: 'easeOut' }}
              style={{ background: `linear-gradient(90deg, ${lang.color}, var(--accent-2))` }}
            />
          </div>
        </div>

        <span className="w-10 shrink-0 text-right font-mono text-sm text-muted">
          {lang.value}%
        </span>
      </div>
    </Reveal>
  )
}

export default function LanguagesPanel() {
  return (
    <div
      id="languages"
      className="grid scroll-mt-24 gap-x-10 gap-y-1 rounded-card border border-line bg-glass p-6 shadow-soft backdrop-blur-[18px] sm:p-8 md:grid-cols-2"
    >
      {languages.map((lang, i) => (
        <LanguageRow key={lang.name} lang={lang} index={i} />
      ))}
    </div>
  )
}
