'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { Menu, X } from 'lucide-react'

gsap.registerPlugin(ScrollToPlugin)

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.05 }
    )

    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = navLinks.map((l) => l.href.replace('#', ''))

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 150) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      setMenuOpen(false)
      gsap.to(window, { duration: 1.1, scrollTo: { y: el, offsetY: 80 }, ease: 'power3.inOut' })
    }
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-[0_4px_24px_rgba(37,99,235,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('#home')
          }}
          className="flex items-center shrink-0 w-44 sm:w-56 h-14 relative"
        >
          <img
            src="/logo.png"
            alt="Veltrio"
            className="absolute inset-0 w-full h-full object-contain object-left"
            style={{ transform: 'scale(2.65)', transformOrigin: 'left center' }}
          />
        </a>

        {/* Center Floating Pill Nav */}
        <div className="hidden md:flex items-center bg-white/85 backdrop-blur-md border border-white/90 shadow-[0_6px_28px_rgba(37,99,235,0.07)] rounded-full px-2 py-1.5">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className={`px-4 py-1.5 rounded-full text-[14px] transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#EEF3FF] text-[#0F172A] font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/60 font-medium'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Right WhatsApp Pill CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="https://wa.me/919342226934?text=Hi%20Veltrio%2C%20I%27d%20like%20to%20start%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/95 hover:bg-white border border-slate-200/80 text-[#0F172A] rounded-full text-[14px] font-semibold shadow-[0_6px_20px_rgba(41,121,209,0.08)] hover:shadow-[0_10px_24px_rgba(125,62,193,0.15)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#25D366]">
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.141 5.266-1.375c1.469.797 3.109 1.219 4.766 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.453 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.516-.156.156-.313.328-.141.625.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.719-.172 1.422Z" />
            </svg>
            WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2.5 rounded-full bg-white/85 border border-slate-200/70 text-[#0F172A] shadow-sm hover:text-[#2563EB] transition-colors relative z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-20 left-4 right-4 md:hidden bg-white/95 backdrop-blur-xl border border-slate-200/80 rounded-3xl px-5 py-4 space-y-1 shadow-2xl shadow-blue-500/10 max-h-[calc(100vh-6rem)] overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className={`block w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#EEF3FF] text-[#2979D1]'
                    : 'text-slate-700 hover:text-[#2979D1] hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            )
          })}
          <a
            href="https://wa.me/919342226934?text=Hi%20Veltrio%2C%20I%27d%20like%20to%20start%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full mt-3 py-3 bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] text-white rounded-full text-sm font-semibold shadow-md shadow-purple-500/25 transition-all duration-200"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.141 5.266-1.375c1.469.797 3.109 1.219 4.766 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.453 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.516-.156.156-.313.328-.141.625.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.719-.172 1.422Z" />
            </svg>
            WhatsApp
          </a>
        </div>
      )}
    </nav>
  )
}
