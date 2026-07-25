import { Mail, Phone } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import FadeIn from './FadeIn'

function Contact() {
  return (
    <section id="contact" className="py-20 px-6 text-center bg-blue-50">
      <FadeIn>
        <h2 className="text-3xl font-bold text-blue-950 mb-4">
          Contact
        </h2>

        <p className="text-slate-600 mb-8">
          Terbuka untuk peluang kerja dan kolaborasi. Silakan hubungi saya lewat salah satu channel di bawah.
        </p>

        <div className="flex justify-center gap-6">
          <a href="mailto:mlnryan05@gmail.com" className="text-blue-900 hover:text-blue-700 transition">
            <Mail size={24} />
          </a>
          <a href="https://linkedin.com/in/https://www.linkedin.com/in/ryan-maulana-4a45b6420 " target="_blank" rel="noreferrer" className="text-blue-900 hover:text-blue-700 transition">
            <FaLinkedin size={24} />
          </a>
          <a href="https://github.com/ryanmlnaa" target="_blank" rel="noreferrer" className="text-blue-900 hover:text-blue-700 transition">
            <FaGithub size={24} />
          </a>
          <a href="tel:+6281252519535" className="text-blue-900 hover:text-blue-700 transition">
            <Phone size={24} />
          </a>
        </div>

        <p className="text-xs text-slate-400 mt-16">
          © 2026 Ryan Maulana. All rights reserved.
        </p>
      </FadeIn>
    </section>
  )
}

export default Contact