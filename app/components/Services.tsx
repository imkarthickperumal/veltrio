'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Code2, Smartphone, Cloud, Brain, Megaphone, Palette,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'High-performance web apps built with React, Next.js and modern stacks. SEO-optimized, blazing fast.',
    color: '#1a56ff',
    bg: '#EEF2FF',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Dev',
    description: 'Cross-platform iOS & Android apps with React Native. Native feel, single codebase.',
    color: '#22C55E',
    bg: '#F0FDF4',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable AWS, GCP & Azure architectures. DevOps, CI/CD pipelines, and infrastructure automation.',
    color: '#38BDF8',
    bg: '#F0F9FF',
  },
  {
    icon: Brain,
    title: 'AI / ML Integration',
    description: 'Embed AI into your products — LLMs, computer vision, recommendation systems and predictive analytics.',
    color: '#F97316',
    bg: '#FFF7ED',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Data-driven SEO, PPC and content strategies that convert. Analytics-backed growth campaigns.',
    color: '#EC4899',
    bg: '#FDF2F8',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Premium interfaces crafted in Figma — wireframes, prototypes, design systems and motion design.',
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        }
      )
      const cards = cardsRef.current?.querySelectorAll('.svc-card')
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60 },
          {
            opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-24 bg-[#F8F9FC] relative overflow-hidden">
      {/* Subtle deco */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headRef} className="text-center mb-14">
          <span className="section-label">Our Services</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1a1a2e] mb-4">
            The Best Choice for Your<br className="hidden sm:block" />
            <span className="gradient-text"> Digital Marketing</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            End-to-end digital solutions that transform ideas into powerful, scalable products.
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(svc => (
            <div
              key={svc.title}
              className="svc-card card p-7 cursor-default group"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: svc.bg }}
              >
                <svc.icon size={26} style={{ color: svc.color }} />
              </div>
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{svc.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{svc.description}</p>
              <div
                className="mt-5 inline-flex items-center gap-1 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ color: svc.color }}
              >
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
