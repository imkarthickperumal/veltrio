'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, Map, Hammer, Rocket } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description: 'We deep-dive into your business goals, competitive landscape, and user needs to lay a solid strategic foundation.',
    color: '#1a56ff',
    bg: '#EEF2FF',
  },
  {
    number: '02',
    icon: Map,
    title: 'Planning',
    description: 'Architecture, wireframes, tech stack selection, and a detailed project roadmap with milestones and deliverables.',
    color: '#F97316',
    bg: '#FFF7ED',
  },
  {
    number: '03',
    icon: Hammer,
    title: 'Development',
    description: 'Agile sprints, clean code, continuous integration. We build fast, test thoroughly, and iterate based on feedback.',
    color: '#22C55E',
    bg: '#F0FDF4',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch',
    description: 'Deployment, monitoring, and post-launch support. We make sure your product goes live smoothly and scales well.',
    color: '#EC4899',
    bg: '#FDF2F8',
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
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headRef.current, start: 'top 85%' },
        }
      )
      const stepEls = stepsRef.current?.querySelectorAll('.process-step')
      if (stepEls) {
        gsap.fromTo(
          stepEls,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: stepsRef.current, start: 'top 80%' },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headRef} className="text-center mb-16">
          <span className="section-label">How We Work</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1a1a2e] mb-4">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            A proven 4-step framework that turns your vision into a launched product.
          </p>
        </div>

        {/* Steps grid */}
        <div ref={stepsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={step.title} className="process-step card p-7 group cursor-default relative overflow-hidden">
              {/* Step number bg */}
              <div
                className="absolute top-4 right-5 text-5xl font-black leading-none pointer-events-none select-none opacity-6"
                style={{ color: step.color, opacity: 0.07 }}
              >
                {step.number}
              </div>
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: step.bg }}
              >
                <step.icon size={26} style={{ color: step.color }} />
              </div>
              {/* Step badge */}
              <span
                className="inline-block text-[0.65rem] font-black tracking-[0.15em] uppercase mb-2 px-2.5 py-1 rounded-full"
                style={{ background: step.bg, color: step.color }}
              >
                Step {idx + 1}
              </span>
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
