'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Lightbulb, TrendingUp, Users, CheckCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const highlights = [
  { icon: Lightbulb, title: 'Innovation Driven', description: 'We stay ahead of industry trends, constantly exploring new technologies and methodologies.', color: '#7D3EC1' },
  { icon: TrendingUp, title: 'Scalable Solutions', description: 'Every product we build is architected to scale — from 100 to 10 million users without friction.', color: '#2979D1' },
  { icon: Users, title: 'Client-Focused', description: 'Transparent processes, weekly updates, and genuine partnerships — not just vendor relationships.', color: '#DB519A' },
]



const checkpoints = [
  'High-velocity execution',
  'Data-driven creative design',
  'Next-gen tech stack',
  'Obsessive attention to detail',
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: textRef.current, start: 'top 80%' } }
      )
      gsap.fromTo(
        rightRef.current?.querySelectorAll('.about-item') ?? [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: rightRef.current, start: 'top 80%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #F5F8FF 0%, #EEF3FF 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div ref={textRef}>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-blue-100 text-[#2563EB] text-xs font-bold uppercase tracking-widest mb-4 shadow-xs">
              About Us
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0F172A] mb-5 leading-tight tracking-tight">
              Breaking Rules,{' '}
              <span className="gradient-text">Building Icons</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-6">
              Veltrio is a powerhouse of digital innovation,
              where bold ideas meet fearless execution. We specialize in transforming ambitious
              concepts into high-velocity digital products that dominate the market and
              leave a lasting mark.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Whether it's a disruptive MVP or a global-scale platform, we combine
              raw creativity with technical precision to build the future of the web.
            </p>

            {/* Checkpoints */}
            <ul className="space-y-3 mb-10">
              {checkpoints.map(pt => (
                <li key={pt} className="flex items-center gap-3 text-sm font-medium text-[#0F172A]">
                  <CheckCircle size={17} className="text-[#2563EB] shrink-0" />
                  {pt}
                </li>
              ))}
            </ul>


          </div>

          {/* Right */}
          <div ref={rightRef} className="space-y-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="about-item card p-6 flex items-start gap-5 group"
              >
                <div
                  className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${h.color}15` }}
                >
                  <h.icon size={22} style={{ color: h.color }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A] mb-1">{h.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{h.description}</p>
                </div>
              </div>
            ))}

            {/* Quote card */}
            <div
              className="about-item rounded-3xl p-6 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #EEF3FF 0%, #E0E7FF 100%)', border: '1.5px solid rgba(99, 102, 241, 0.25)' }}
            >
              <div className="absolute top-3 left-4 text-6xl text-[#2563EB] opacity-20 font-serif leading-none select-none">&ldquo;</div>
              <p className="text-[#0F172A] font-semibold text-base leading-relaxed relative z-10 pt-3">
                We don&apos;t just build products — we build partnerships that last and solutions that scale.
              </p>
              <div className="mt-3 relative z-10">
                <span className="text-sm font-bold text-[#2563EB]">Veltrio Team</span>
                <span className="text-slate-500 text-sm"> · Digital Agency</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
