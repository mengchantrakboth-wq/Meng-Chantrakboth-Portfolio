import Reveal from './Reveal'
import { badge } from '../lib/ui'

export default function SectionHead({ eyebrow, title, sub }) {
  return (
    <Reveal className="mb-[52px] text-center">
      <span className={badge}>{eyebrow}</span>
      <h2 className="mx-0 mb-2.5 mt-4 font-heading text-[clamp(1.8rem,4.5vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.035em] after:mx-auto after:mt-4 after:block after:h-[3px] after:w-14 after:rounded-[3px] after:bg-[linear-gradient(90deg,var(--accent),var(--accent-2))] after:content-['']">
        {title}
      </h2>
      {sub && <p className="font-body text-[1.02rem] text-muted">{sub}</p>}
    </Reveal>
  )
}
