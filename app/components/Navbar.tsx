'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { Menu, X, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollToPlugin)

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { 
    label: 'Products', 
    dropdown: [
      { label: 'MaintOrbit', href: 'https://maintorbit.com/' },
      { label: 'TN TRB', href: 'https://www.adhiyanacademy.in/' }
    ] 
  },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.1 }
    )

    const handleScroll = () => {
      setScrolled(window.scrollY > 120)
      const sections = navLinks
        .filter((l) => l.href)
        .map((l) => l.href!.replace('#', ''))
      if (!sections.includes('contact')) sections.push('contact')

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 130) {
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
      setProductsOpen(false)
      gsap.to(window, { duration: 1.2, scrollTo: { y: el, offsetY: 80 }, ease: 'power3.inOut' })
    }
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-20 flex items-center transition-all duration-400 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between gap-8">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('#home') }} className="flex items-center shrink-0 w-48 sm:w-64 lg:w-[340px] h-14 sm:h-16 relative">
            <img src="/logo.png" alt="MaintOrbit" className="absolute inset-0 w-full h-full object-contain object-left" style={{ transform: 'scale(2.6)', transformOrigin: 'left center' }} />
          </a>

          {/* Desktop Nav & Right side combined */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10 xl:gap-12">
            <ul className="flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <li key={link.label} className={link.dropdown ? "relative group" : ""}>
                  {link.dropdown ? (
                    <>
                      <button className={`flex items-center gap-1 relative text-[15px] font-medium transition-colors duration-200 cursor-pointer tracking-tight ${
                          scrolled ? 'text-slate-600 hover:text-[#0B1120]' : 'text-white/90 hover:text-white'
                        }`}>
                        {link.label}
                        <ChevronRight size={14} className="rotate-90 opacity-70 group-hover:rotate-[-90deg] transition-transform duration-200" />
                      </button>
                      <div className="absolute top-full left-0 mt-4 w-56 bg-white border border-slate-100 shadow-xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden">
                        <div className="py-2">
                          {link.dropdown.map(drop => (
                            <a
                              key={drop.label}
                              href={drop.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-5 py-3 text-sm font-medium text-slate-600 hover:text-[#2979D1] hover:bg-slate-50 transition-colors"
                            >
                              {drop.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <button
                      onClick={() => link.href && scrollTo(link.href)}
                      className={`relative text-[15px] font-medium transition-colors duration-200 cursor-pointer tracking-tight ${
                        activeSection === (link.href || '').replace('#', '')
                          ? (scrolled ? 'text-[#0B1120] font-semibold' : 'text-white font-semibold')
                          : (scrolled ? 'text-slate-600 hover:text-[#0B1120]' : 'text-white/80 hover:text-white')
                      }`}
                    >
                      {link.label}
                      {/* Pink dot indicator like the reference image design */}
                      {activeSection === (link.href || '').replace('#', '') && (
                        <span className="absolute -top-1 -right-2 w-1.5 h-1.5 rounded-full bg-[#DB519A]" />
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/919342226934?text=Hi%20Veltrio%2C%20I%27d%20like%20to%20start%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] text-white rounded-full text-[15px] font-bold hover:shadow-lg hover:shadow-[#7D3EC1]/30 hover:-translate-y-0.5 transition-all duration-300 tracking-wide"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className={`md:hidden p-2 transition-colors relative z-50 ${
              scrolled ? 'text-[#1a1a2e] hover:text-[#2979D1]' : 'text-white hover:text-white/70'
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full md:hidden bg-white border-t border-black/[0.06] px-6 py-4 space-y-1 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.label}>
                  <button
                    onClick={() => setProductsOpen(!productsOpen)}
                    className="flex w-full items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#2979D1] hover:bg-blue-50 transition-all duration-200"
                  >
                    {link.label}
                    <ChevronRight size={16} className={`transition-transform duration-200 opacity-70 ${productsOpen ? 'rotate-90' : ''}`} />
                  </button>
                  {productsOpen && (
                    <div className="pl-4 pr-2 py-1 space-y-1">
                      {link.dropdown.map(drop => (
                        <a
                          key={drop.label}
                          href={drop.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-[#2979D1] hover:bg-blue-50/50 transition-all duration-200"
                        >
                          {drop.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={link.label}
                  onClick={() => link.href && scrollTo(link.href)}
                  className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#2979D1] hover:bg-blue-50 transition-all duration-200"
                >
                  {link.label}
                </button>
              )
            ))}
            <a href="https://wa.me/919342226934?text=Hi%20Veltrio%2C%20I%27d%20like%20to%20start%20a%20project" target="_blank" rel="noopener noreferrer" className="block w-full mt-3 py-3 bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] text-white rounded-full text-sm font-semibold text-center hover:shadow-lg hover:shadow-[#7D3EC1]/30 transition-all duration-300">
              Start a Project
            </a>
          </div>
        )}
      </nav>
    </>
  )
}
