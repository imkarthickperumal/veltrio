'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import {
  Code2,
  Smartphone,
  Cloud,
  Brain,
  Megaphone,
  Palette,
  ArrowUpRight,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const services = [
  {
    icon: Code2,
    tag: 'Engineering',
    title: 'Web Development',
    description:
      'High-performance web apps built with React, Next.js and modern stacks. SEO-optimized, blazing fast.',
    image: '/services/web-dev.svg',
  },
  {
    icon: Smartphone,
    tag: 'iOS & Android',
    title: 'Mobile App Dev',
    description:
      'Cross-platform iOS & Android apps with React Native. Native feel, single codebase.',
    image: '/services/mobile-dev.svg',
  },
  {
    icon: Cloud,
    tag: 'Infrastructure',
    title: 'Cloud Solutions',
    description:
      'Scalable AWS, GCP & Azure architectures. DevOps, CI/CD pipelines, and infrastructure automation.',
    image: '/services/cloud.svg',
  },
  {
    icon: Brain,
    tag: 'Intelligence',
    title: 'AI / ML Integration',
    description:
      'Embed AI into your products — LLMs, computer vision, recommendation systems and predictive analytics.',
    image: '/services/ai-ml.svg',
  },
  {
    icon: Megaphone,
    tag: 'Growth',
    title: 'Digital Marketing',
    description:
      'Data-driven SEO, PPC and content strategies that convert. Analytics-backed growth campaigns.',
    image: '/services/marketing.svg',
  },
  {
    icon: Palette,
    tag: 'Product Design',
    title: 'UI/UX Design',
    description:
      'Premium interfaces crafted in Figma — wireframes, prototypes, design systems and motion design.',
    image: '/services/ui-ux.svg',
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
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
      const cards = cardsRef.current?.querySelectorAll('.svc-card')
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) {
      gsap.to(window, { duration: 1.1, scrollTo: { y: el, offsetY: 80 }, ease: 'power3.inOut' })
    }
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #F5F8FF 0%, #F1ECFF 50%, #F5F8FF 100%)',
      }}
    >
      {/* Soft atmospheric radial glow tinted with logo colors */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.16] pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, #DB519A 0%, #7D3EC1 45%, transparent 75%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[450px] h-[450px] rounded-full opacity-[0.14] pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, #38B2EA 0%, #2979D1 45%, transparent 75%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={headRef} className="text-center mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-purple-100 text-[#7D3EC1] text-xs font-bold uppercase tracking-widest mb-4 shadow-xs">
            Our Services
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0F172A] mb-4 tracking-tight">
            The Best Choice for Your
            <br className="hidden sm:block" />
            <span className="gradient-text"> Digital Growth</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">
            End-to-end digital solutions that transform ideas into powerful, scalable products.
          </p>
        </div>

        {/* 3-Column Visual Service Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="svc-card group bg-white/90 backdrop-blur-xl rounded-3xl border border-white p-4 shadow-[0_18px_48px_-16px_rgba(41,121,209,0.1)] hover:shadow-[0_24px_60px_-14px_rgba(125,62,193,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              {/* Visual Preview Image */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#EEF5FF] via-[#F3EEFF] to-[#FCEFF7] mb-5 aspect-[400/220] flex items-center justify-center p-4">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-semibold text-[#0F172A] shadow-xs border border-purple-100/60">
                  <svc.icon size={12} className="text-[#7D3EC1]" />
                  {svc.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="px-2 pb-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2 font-display">
                    {svc.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2979D1] hover:text-[#7D3EC1] transition-colors cursor-pointer"
                  >
                    Start a project
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                  <span className="w-2 h-2 rounded-full bg-[#EEF3FF] group-hover:bg-gradient-to-r group-hover:from-[#2979D1] group-hover:to-[#DB519A] transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
