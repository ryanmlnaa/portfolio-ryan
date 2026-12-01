import { Mail, Phone } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ryan-maulana-4a45b6420', icon: FaLinkedin },
  { label: 'GitHub', href: 'https://github.com/ryanmlnaa', icon: FaGithub },
  { label: '0812-5251-9535', href: 'tel:+6281252519535', icon: Phone },
]

function Contact() {
  return (
    <footer id="contact" className="bg-brand-deep text-white px-6 pt-20 pb-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-xl leading-tight">
          Punya posisi atau project yang cocok? Hubungi saya.
        </h2>
        <p className="mt-4 text-white/75 max-w-md">
          Saya terbuka untuk peluang kerja dan kolaborasi. Email biasanya paling cepat saya balas.
        </p>

        <a
          href="mailto:mlnryan05@gmail.com"
          className="mt-8 inline-flex items-center gap-3 rounded-lg bg-sun px-6 py-3 font-semibold text-ink hover:bg-white transition-colors"
        >
          <Mail size={20} />
          mlnryan05@gmail.com
        </a>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-white/85 hover:text-sun transition-colors"
              >
                <Icon size={18} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-16 pt-6 border-t border-white/15 text-sm text-white/60">
          © 2026 Ryan Maulana
        </p>
      </div>
    </footer>
  )
}

export default Contact
