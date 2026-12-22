import { Mail, Facebook, Github } from 'lucide-react'
import { container } from '../lib/ui'

// Replace placeholder links with your actual profiles.
const contact = [
  [Mail, 'mengchantrakboth@gmail.com', 'mailto:mengchantrakboth@gmail.com'],
  [Github, 'GitHub', 'https://github.com/mengchantrakboth-wq'],
  [Facebook, 'Facebook', 'https://www.facebook.com/meng.chantrakboth'],
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-transparent py-12 max-[760px]:py-9">
      <div className={`${container} grid grid-cols-2 items-start gap-10 max-[760px]:grid-cols-1`}>
        <div>
          <p className="font-heading text-base font-bold tracking-[0.04em]">
            Meng Chantrakboth
          </p>

          <span className="mt-2.5 inline-block rounded-full border border-line bg-glass px-3 py-1 font-mono text-[0.78rem] font-medium text-accent">
            Web Developer | Computer Science Student
          </span>

          <p className="mt-[22px] font-mono text-[0.78rem] tracking-[0.06em] text-muted">
            © {new Date().getFullYear()} Meng Chantrakboth.
            ALL RIGHTS RESERVED.
          </p>
        </div>

        <ul className="grid gap-4">
          {contact.map(([Icon, label, href]) => (
            <li key={label} className="flex items-center gap-3.5 break-words font-body text-[0.95rem] font-medium text-muted">
              <Icon size={24} className="shrink-0 text-accent" />
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-200 hover:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
