'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { Phone, ArrowRight, Star } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const partners = ['Logoipsum', 'Logoipsum', 'LOGO', 'Logoipsum', 'Logoipsum', 'Logoip']

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const pillsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })
      tl.fromTo(
        headRef.current?.querySelectorAll('.hero-item') ?? [],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
      )

      gsap.to(pillsRef.current?.querySelectorAll('.floating-pill') ?? [], {
        y: '-=15',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.5,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) gsap.to(window, { duration: 1.2, scrollTo: { y: el, offsetY: 80 }, ease: 'power3.inOut' })
  }

  return (
    <section id="home" ref={sectionRef} className="relative bg-[#F4F3EA] pt-32 sm:pt-40 pb-16 sm:pb-20 overflow-hidden flex flex-col justify-center min-h-[100vh] sm:min-h-[90vh]">
      
      {/* Background Gradient Blobs */}
      <div className="absolute top-1/4 -left-20 md:-left-40 w-[600px] h-[600px] bg-[#4A66F5] rounded-full opacity-40 blur-[140px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute top-1/4 -right-10 md:-right-20 w-[500px] h-[500px] bg-[#FFD166] rounded-full opacity-50 blur-[120px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>
      <div className="absolute -bottom-40 right-1/4 w-[700px] h-[700px] bg-[#4A66F5] rounded-full opacity-30 blur-[160px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div ref={headRef} className="text-center max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Rating Badge */}
          <div className="hero-item flex items-center gap-2 mb-6">
            <Star size={16} fill="#F59E0B" color="#F59E0B" />
            <span className="text-sm font-medium text-slate-600">
              4.8 Rating from delighted clients
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-item font-display font-bold text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] text-[#1a1a2e] tracking-tight mb-6 sm:mb-8">
            <span className="animated-text-gradient pb-1 sm:pb-2">Creating Powerful Digital</span>
            <br />
            <span className="animated-text-gradient pb-1 sm:pb-2">Experiences That Drive</span>{' '}
            <span className="relative inline-block text-[#2979D1]">
              <svg className="absolute -left-10 top-1/2 -translate-y-1/2 w-10 h-10 hidden md:block" viewBox="0 0 24 24" fill="none" stroke="#2979D1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 12 2c-3.3 0-6 2.7-6 6v4" />
                <path d="M9 16l3 3 3-3" />
              </svg>
              Success
            </span>
          </h1>

          {/* Subheadline */}
          <p className="hero-item text-slate-500 text-base md:text-lg leading-relaxed mb-10 max-w-2xl px-4">
            We're a digital-first startup agency turning ideas into exceptional digital experiences—focused on web, mobile, and AI.
          </p>

          {/* CTAs */}
          <div className="hero-item flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 w-full sm:w-auto z-10">
            <button
              onClick={() => scrollTo('contact')}
              className="px-8 py-3.5 bg-[#2979D1] text-white rounded-full text-base font-semibold hover:bg-[#1f5bb0] transition-all flex items-center gap-2 w-full sm:w-auto justify-center shadow-lg shadow-[#2979D1]/20"
            >
              <Phone size={18} />
              Book a Free Call
            </button>
            <button
              onClick={() => scrollTo('process')}
              className="px-8 py-3.5 bg-transparent border-2 border-[#2979D1] text-[#2979D1] rounded-full text-base font-semibold hover:bg-slate-100 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Our Project
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Floating Elements (Desktop only) */}
          <div ref={pillsRef} className="hidden lg:block absolute inset-0 pointer-events-none">
            {/* Left Pill */}
            <div className="floating-pill absolute top-[30%] left-[8%] bg-[#DB519A] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-[#DB519A]/30 rotate-[-5deg]">
              Design
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            {/* Right Pill */}
            <div className="floating-pill absolute top-[55%] right-[10%] bg-[#38B2EA] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-[#38B2EA]/30 rotate-[5deg]">
              <svg className="w-4 h-4 rotate-[120deg]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Engineering
            </div>
          </div>
        </div>

        {/* Partners */}
        <div className="hidden mt-12 sm:mt-16 text-center hero-item overflow-hidden">
          <p className="text-slate-600 text-sm font-medium mb-8">
            Trusted by modern <span className="text-[#DB519A] font-bold">startups & businesses</span>
          </p>
          
          <div className="flex overflow-hidden w-full group mask-image-gradient">
            {/* Left-to-right scroll (moving left) */}
            <div className="flex animate-marquee min-w-max">
              {[...partners, ...partners].map((p, i) => (
                <div key={i} className="text-xl md:text-2xl font-bold font-display text-slate-800 flex items-center gap-2 mx-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer">
                  {i % 2 === 0 && <span className="text-[#2979D1]">❖</span>}
                  {i % 3 === 0 && <span className="text-[#38B2EA]">⬡</span>}
                  {p}
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="flex animate-marquee min-w-max">
              {[...partners, ...partners].map((p, i) => (
                <div key={`dup-${i}`} className="text-xl md:text-2xl font-bold font-display text-slate-800 flex items-center gap-2 mx-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer">
                  {i % 2 === 0 && <span className="text-[#2979D1]">❖</span>}
                  {i % 3 === 0 && <span className="text-[#38B2EA]">⬡</span>}
                  {p}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex overflow-hidden w-full group mt-8 mask-image-gradient">
             {/* Right-to-left scroll (moving right) */}
             <div className="flex animate-marquee-reverse min-w-max">
              {[...partners, ...partners].map((p, i) => (
                <div key={i} className="text-xl md:text-2xl font-bold font-display text-slate-800 flex items-center gap-2 mx-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer">
                  {i % 2 === 0 && <span className="text-[#2979D1]">❖</span>}
                  {i % 3 === 0 && <span className="text-[#38B2EA]">⬡</span>}
                  {p}
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="flex animate-marquee-reverse min-w-max">
              {[...partners, ...partners].map((p, i) => (
                <div key={`dup-rev-${i}`} className="text-xl md:text-2xl font-bold font-display text-slate-800 flex items-center gap-2 mx-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer">
                  {i % 2 === 0 && <span className="text-[#2979D1]">❖</span>}
                  {i % 3 === 0 && <span className="text-[#38B2EA]">⬡</span>}
                  {p}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
