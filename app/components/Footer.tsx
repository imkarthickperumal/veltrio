'use client'

import { useEffect, useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const brandTextRef = useRef<HTMLHeadingElement>(null)
  const ioRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (brandTextRef.current) {
        gsap.fromTo(
          brandTextRef.current,
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (ioRef.current) {
        gsap.to(ioRef.current, {
          opacity: 0.95,
          scale: 1.03,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, footerRef)
    return () => ctx.revert()
  }, [])

  const scrollTop = () =>
    gsap.to(window, { duration: 1.2, scrollTo: { y: 0 }, ease: 'power3.inOut' })

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-br from-[#F4F7FF] via-[#EEF1FF] to-[#F7ECFA] overflow-hidden"
    >
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#38B2EA]/20 blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#DB519A]/15 blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative z-10">
        <div className="overflow-hidden">
          {/* Big Brand Banner — No background box, only gradient text on footer canvas */}
          <div className="relative w-full h-[180px] sm:h-[220px] lg:h-[260px] overflow-hidden">
            {/* Decorative paper plane */}
            <div className="absolute left-[15%] top-4 sm:top-6 z-20 doodle-float opacity-85">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                className="text-[#7D3EC1] drop-shadow-sm"
              >
                <path
                  d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Dotted trail */}
            <svg
              className="absolute left-[8%] top-8 sm:top-12 z-10 opacity-45"
              width="120"
              height="80"
              viewBox="0 0 120 80"
              fill="none"
            >
              <path
                d="M0 60 C30 60, 40 20, 70 30 S110 10, 120 0"
                stroke="#2979D1"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Decorative circles */}
            <div className="absolute right-[12%] top-6 w-12 h-12 rounded-full bg-[#38B2EA]/15 z-[5] doodle-float-med" />
            <div className="absolute right-[8%] top-2 w-6 h-6 rounded-full bg-[#DB519A]/15 z-[5] doodle-float" />
            <div className="absolute left-[5%] bottom-8 w-10 h-10 rounded-full bg-[#7D3EC1]/15 z-[5] doodle-float-med" />

            {/* Large VELTRIO text — centered with animated logo-mixing gradient */}
            <div className="absolute inset-0 flex items-center justify-center z-[1]">
              <h2
                ref={brandTextRef}
                className="text-[64px] sm:text-[120px] lg:text-[180px] xl:text-[220px] font-black tracking-wide leading-none select-none whitespace-nowrap"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <span
                  style={{
                    background:
                      'linear-gradient(90deg, #38B2EA, #2979D1, #7D3EC1, #DB519A, #38B2EA)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    animation: 'gradientFlow 5s linear infinite',
                  }}
                >
                  veltr
                </span>
                <span
                  ref={ioRef}
                  className="inline-block"
                  style={{
                    background:
                      'linear-gradient(90deg, #DB519A, #7D3EC1, #2979D1, #38B2EA, #DB519A)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    animation: 'gradientFlow 4s linear infinite',
                  }}
                >
                  io
                </span>
              </h2>
            </div>
          </div>
        </div>

        {/* Bottom Bar — Full Width */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-5 py-7">
            {/* Left text */}
            <p className="text-sm text-slate-600 text-center sm:text-left">
              Designed &amp; developed by <span className="font-bold text-slate-900">Veltrio</span>
            </p>

            {/* Center — Social Icons (Original Brand Colors) */}
            <div className="flex items-center justify-center gap-4">
              {/* YouTube */}
              <a
                href="#"
                aria-label="YouTube"
                className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5a3 3 0 0 0-2.1 2.1C0 8 0 12 0 12s0 4 .5 5.8a3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 16 24 12 24 12s0-4-.5-5.8ZM9.8 15.5V8.5l6.2 3.5-6.2 3.5Z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/veltrio.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-[#E4405F] hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              {/* X (Twitter) */}
              <a
                href="#"
                aria-label="X"
                className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-[#000000] hover:bg-[#000000] hover:text-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M20.45 20.45h-3.56V14.9c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.64H9.34V9h3.42v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z" />
                </svg>
              </a>
            </div>

            {/* Right — Copyright */}
            <p className="text-sm text-slate-600 text-center sm:text-right">
              © 2027 Veltrio. All rights reserved
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] flex items-center justify-center text-white shadow-lg shadow-purple-400/40 hover:scale-110 transition-all duration-200 cursor-pointer"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  )
}
