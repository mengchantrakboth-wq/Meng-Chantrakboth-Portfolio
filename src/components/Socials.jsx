import { Facebook, Github } from 'lucide-react'

const items = [
  [Facebook, 'Facebook', 'https://www.facebook.com/meng.chantrakboth'],
  [Github, 'GitHub', 'https://github.com/mengchantrakboth-wq'],
]

export default function Socials() {
  return (
    <ul className="socials">
      {items.map(([Icon, label, href]) => (
        <li key={label}><a href={href} aria-label={label} target="_blank" rel="noreferrer"><Icon size={18} /></a></li>
      ))}
    </ul>
  )
}
