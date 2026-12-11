
import { Mail, Facebook, Github } from 'lucide-react'

// Replace placeholder links with your actual profiles.
const contact = [
  [Mail, 'mengchantrakboth@gmail.com', 'mailto:mengchantrakboth@gmail.com'],
  [Github, 'GitHub', 'https://github.com/mengchantrakboth-wq'],
  [Facebook, 'Facebook', 'https://www.facebook.com/meng.chantrakboth'],
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="logo">Meng Chantrakboth</p>

          <span className="tag">
            Backend Developer | Computer Science Student
          </span>

          <p className="copy">
            © {new Date().getFullYear()} Meng Chantrakboth.
            ALL RIGHTS RESERVED.
          </p>
        </div>

        <ul className="contact-list">
          {contact.map(([Icon, label, href]) => (
            <li key={label}>
              <Icon size={24} />
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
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
