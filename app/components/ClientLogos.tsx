'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const clientImages = [
  {
    name: 'ScriptDoctor',
    image: '/clients/01_scriptdoctor.jpeg',
  },
  {
    name: 'Modern Engineers',
    image: '/clients/02_modernenginner.jpg',
  },
  {
    name: 'Prabu & Prabu Construction',
    image: '/clients/03_Prabu%20%26%20Prabu%20Construction%20Logo.png',
  },
  {
    name: 'Iniyagam',
    image: '/clients/04_iniyagam.jpeg',
  },
]

export default function ClientLogos() {
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  const singleSet = [...clientImages, ...clientImages]

  useEffect(() => {
    if (!trackRef.current) return
    const ctx = gsap.context(() => {
      tweenRef.current = gsap.fromTo(
        trackRef.current,
        { xPercent: 0 },
        {
          xPercent: -50,
          duration: 24,
          ease: 'none',
          repeat: -1,
        }
      )
    }, trackRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      aria-label="Trusted Clients"
      className="py-10 sm:py-12 bg-white border-y border-slate-100/80 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
          Trusted by Our Clients
        </p>
      </div>

      {/* Seamless Left-to-Right Auto-Scroll Marquee (Client Images Only) */}
      <div
        className="relative w-full overflow-hidden mask-image-gradient"
        onMouseEnter={() => tweenRef.current?.pause()}
        onMouseLeave={() => tweenRef.current?.resume()}
      >
        <div ref={trackRef} className="flex w-max items-center will-change-transform">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center shrink-0">
              {singleSet.map((item, idx) => (
                <div key={`${dupIndex}-${item.name}-${idx}`} className="pr-5 sm:pr-8 shrink-0">
                  <div className="flex items-center justify-center px-5 py-3 sm:px-7 sm:py-4 rounded-2xl bg-[#F8FAFF] border border-slate-200/70 shadow-xs hover:border-[#2979D1]/40 hover:shadow-md transition-all duration-300">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 sm:h-16 w-auto max-w-[150px] sm:max-w-[200px] object-contain rounded-lg"
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
