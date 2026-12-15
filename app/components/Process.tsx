'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, Map, Hammer, Rocket, Clock, CheckCircle2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    timeline: 'Week 1',
    image: '/process/discovery.svg',
    description:
      'We deep-dive into your business goals, competitive landscape, and user needs to lay a solid strategic foundation.',
    highlights: ['User & Market Audit', 'Scope & KPIs'],
  },
  {
    number: '02',
    icon: Map,
    title: 'Planning',
    timeline: 'Week 2',
    image: '/process/planning.svg',
    description:
      'Interactive Figma prototypes, system architecture, tech stack selection, and a milestone-driven roadmap.',
    highlights: ['Figma Prototypes', 'Cloud Architecture'],
  },
  {
    number: '03',
    icon: Hammer,
    title: 'Development',
    timeline: 'Weeks 3–6',
    image: '/process/development.svg',
    description:
      'Agile sprints, clean modular code, automated QA, and weekly live staging previews for fast feedback.',
    highlights: ['Weekly Live Demos', 'Automated QA'],
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch',
    timeline: 'Go-Live',
    image: '/process/launch.svg',
    description:
      'Zero-downtime deployment, monitoring, analytics setup, and dedicated post-launch support to help you scale.',
    highlights: ['CI/CD Rollout', '99.9% Uptime SLA'],
  },
]

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: headRef.current, start: 'top 85%' },
        }
      )
      const stepEls = stepsRef.current?.querySelectorAll('.process-step')
      if (stepEls) {
        gsap.fromTo(
          stepEls,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: stepsRef.current, start: 'top 82%' },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Soft atmospheric background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] rounded-full opacity-[0.08] pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, #2979D1 0%, #7D3EC1 50%, transparent 75%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={headRef} className="text-center mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#EEF3FF] border border-blue-100 text-[#2979D1] text-xs font-bold uppercase tracking-widest mb-4">
            How We Work
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0F172A] mb-4 tracking-tight">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">
            A proven 4-step framework that turns your vision into a launched product.
          </p>
        </div>

        {/* 4-Step Visual Card Grid */}
        <div ref={stepsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="process-step group bg-[#F8FAFF]/90 hover:bg-white rounded-3xl border border-slate-200/70 hover:border-purple-200/80 p-4 shadow-[0_14px_40px_-16px_rgba(41,121,209,0.1)] hover:shadow-[0_22px_54px_-14px_rgba(125,62,193,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Step Image Frame */}
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#EEF5FF] via-[#F3EEFF] to-[#FCEFF7] mb-4 aspect-[400/220]">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#0F172A] shadow-xs">
                      <Icon size={12} className="text-[#7D3EC1]" />
                      Step {idx + 1}
                    </span>
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-semibold text-[#2979D1] shadow-xs">
                      <Clock size={10} />
                      {step.timeline}
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div className="px-1.5">
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-bold text-[#0F172A] font-display">
                        {step.title}
                      </h3>
                      <span className="text-xs font-black text-slate-300">{step.number}</span>
                    </div>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Step Highlights */}
                <div className="px-1.5 pt-3 border-t border-slate-100 space-y-1.5">
                  {step.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 size={13} className="text-[#2979D1] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
