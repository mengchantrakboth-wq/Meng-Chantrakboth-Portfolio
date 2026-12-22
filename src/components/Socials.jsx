import { Facebook, Github } from 'lucide-react'

const items = [
  [Facebook, 'Facebook', 'https://www.facebook.com/meng.chantrakboth'],
  [Github, 'GitHub', 'https://github.com/mengchantrakboth-wq'],
]

export default function Socials() {
  return (
    <ul className="my-2 mt-[18px] flex gap-3">
      {items.map(([Icon, label, href]) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target="_blank"
            rel="noreferrer"
            className="grid h-[42px] w-[42px] place-items-center rounded-full border border-line bg-glass backdrop-blur-[10px] transition duration-[250ms] hover:-translate-y-[3px] hover:border-accent hover:bg-glass-strong hover:text-accent"
          >
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  )
}
