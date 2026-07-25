import { Mail, Phone } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

function Contact() {
  return (
    <section className="py-20 px-6 text-center bg-blue-950">
      <h2 className="text-3xl font-bold text-white mb-4">
        Contact
      </h2>

      <p className="text-blue-200 mb-8">
        Terbuka untuk peluang kerja dan kolaborasi. Silakan hubungi saya lewat salah satu channel di bawah.
      </p>

      <div className="flex justify-center gap-6">
        <a href="mailto:emailkamu@gmail.com" className="text-blue-200 hover:text-white transition">
          <Mail size={24} />
        </a>
        <a href="https://linkedin.com/in/username-kamu" target="_blank" rel="noreferrer" className="text-blue-200 hover:text-white transition">
          <FaLinkedin size={24} />
        </a>
        <a href="https://github.com/username-kamu" target="_blank" rel="noreferrer" className="text-blue-200 hover:text-white transition">
          <FaGithub size={24} />
        </a>
        <a href="tel:+6281234567890" className="text-blue-200 hover:text-white transition">
          <Phone size={24} />
        </a>
      </div>

      <p className="text-xs text-blue-300 mt-16">
        © 2026 Ryan Maulana. All rights reserved.
      </p>
    </section>
  )
}

export default Contact