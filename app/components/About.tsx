'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Lightbulb, TrendingUp, Users, CheckCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const highlights = [
  { icon: Lightbulb, title: 'Innovation Driven', description: 'We stay ahead of industry trends, constantly exploring new technologies and methodologies.', color: '#F97316' },
  { icon: TrendingUp, title: 'Scalable Solutions', description: 'Every product we build is architected to scale — from 100 to 10 million users without friction.', color: '#1a56ff' },
  { icon: Users, title: 'Client-Focused', description: 'Transparent processes, weekly updates, and genuine partnerships — not just vendor relationships.', color: '#22C55E' },
]



const checkpoints = [
  'Dedicated project manager',
  'On-time delivery guarantee',
  '6-month post-launch support',
  'Full source code ownership',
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
        rightRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.1, scrollTrigger: { trigger: rightRef.current, start: 'top 80%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-[#F8F9FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div ref={textRef}>
            <span className="section-label">About Us</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1a1a2e] mb-5 leading-tight">
              Crafting the Future,{' '}
              <span className="gradient-text">One Pixel</span> at a Time
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-6">
              We are a digital-first agency focused on building scalable and high-performance
              solutions for startups and enterprises. Our team of designers, developers, and
              strategists are united by a single mission: deliver digital products that make
              a measurable impact.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              From rapid MVP launches to complex enterprise platforms, we've helped businesses
              across industries grow their digital presence and drive real results.
            </p>

            {/* Checkpoints */}
            <ul className="space-y-3 mb-10">
              {checkpoints.map(pt => (
                <li key={pt} className="flex items-center gap-3 text-sm font-medium text-[#1a1a2e]">
                  <CheckCircle size={17} className="text-[#22C55E] shrink-0" />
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
                className="card p-6 flex items-start gap-5 group"
              >
                <div
                  className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${h.color}15` }}
                >
                  <h.icon size={22} style={{ color: h.color }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a2e] mb-1">{h.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{h.description}</p>
                </div>
              </div>
            ))}

            {/* Quote card */}
            <div
              className="rounded-2xl p-6 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #FFF7ED 0%, #FEF3C7 100%)', border: '1.5px solid #FCD34D50' }}
            >
              <div className="absolute top-3 left-4 text-6xl text-[#F97316] opacity-20 font-serif leading-none select-none">"</div>
              <p className="text-[#1a1a2e] font-semibold text-base leading-relaxed relative z-10 pt-3">
                We don't just build products — we build partnerships that last and solutions that scale.
              </p>
              <div className="mt-3 relative z-10">
                <span className="text-sm font-bold text-[#F97316]">Veltrio Team</span>
                <span className="text-slate-400 text-sm"> · Digital Agency</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
