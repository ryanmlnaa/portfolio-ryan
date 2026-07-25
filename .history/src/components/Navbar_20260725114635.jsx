import { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { label: "Tentang", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-950/95 backdrop-blur z-50 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <a href="#" className="text-white font-bold text-lg">
          Ryan Maulana
        </a>

        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            
              key={link.href}
              href={link.href}
              className="text-blue-200 hover:text-white transition text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 pb-2">
          {links.map((link) => (
            
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-blue-200 hover:text-white transition text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar