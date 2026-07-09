'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { Phone, ArrowRight, Star, Factory, GraduationCap, Sparkles } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const pillsRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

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

      // Animate the product preview cards
      const cards = cardsRef.current?.querySelectorAll('.hero-product-card')
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            delay: 1,
          }
        )
        // Subtle floating animation
        gsap.to(cards[0], {
          y: '-=8',
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
        if (cards[1]) {
          gsap.to(cards[1], {
            y: '-=10',
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 0.5,
          })
        }
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) gsap.to(window, { duration: 1.2, scrollTo: { y: el, offsetY: 80 }, ease: 'power3.inOut' })
  }

  return (
    <section id="home" ref={sectionRef} className="relative pt-32 sm:pt-40 pb-16 sm:pb-20 overflow-hidden flex flex-col justify-center min-h-[100vh] sm:min-h-[90vh]">
      
      {/* Background image layer */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.6,
        }}
      />

      {/* Gradient overlay on top of image for text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F4F3EA]/60 via-[#F4F3EA]/40 to-[#F4F3EA]/70" />

      {/* Subtle animated gradient blobs */}
      <div className="absolute top-1/4 -left-20 md:-left-40 w-[400px] h-[400px] bg-[#4A66F5] rounded-full opacity-10 blur-[140px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute top-1/4 -right-10 md:-right-20 w-[350px] h-[350px] bg-[#FFD166] rounded-full opacity-10 blur-[120px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>
      <div className="absolute -bottom-40 right-1/4 w-[400px] h-[400px] bg-[#7D3EC1] rounded-full opacity-8 blur-[160px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(41,121,209,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(41,121,209,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-[15%] right-[8%] w-16 h-16 rounded-2xl border-2 border-[#2979D1]/10 rotate-12 doodle-float z-0 pointer-events-none hidden lg:block" />
      <div className="absolute bottom-[20%] left-[5%] w-12 h-12 rounded-full border-2 border-[#DB519A]/10 doodle-float-med z-0 pointer-events-none hidden lg:block" />
      <div className="absolute top-[40%] right-[3%] w-3 h-3 rounded-full bg-[#38B2EA] opacity-30 doodle-float z-0 pointer-events-none hidden lg:block" />
      <div className="absolute top-[25%] left-[12%] w-2 h-2 rounded-full bg-[#7D3EC1] opacity-25 doodle-float-med z-0 pointer-events-none hidden lg:block" />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div ref={headRef} className="text-center max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Rating Badge */}
          <div className="hero-item flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-sm">
              <Star size={14} fill="#F59E0B" color="#F59E0B" />
              <Star size={14} fill="#F59E0B" color="#F59E0B" />
              <Star size={14} fill="#F59E0B" color="#F59E0B" />
              <Star size={14} fill="#F59E0B" color="#F59E0B" />
              <Star size={14} fill="#F59E0B" color="#F59E0B" />
              <span className="text-sm font-medium text-slate-600 ml-1.5">
                4.8 Rating from delighted clients
              </span>
            </div>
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
            We&apos;re a digital-first startup agency turning ideas into exceptional digital experiences—focused on web, mobile, and AI.
          </p>

          {/* CTAs */}
          <div className="hero-item flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full sm:w-auto z-10">
            <button
              onClick={() => scrollTo('contact')}
              className="px-8 py-3.5 bg-gradient-to-r from-[#2979D1] to-[#1f5bb0] text-white rounded-full text-lg font-bold hover:shadow-xl hover:shadow-[#2979D1]/30 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Phone size={18} />
              Book a Free Call
            </button>
            <button
              onClick={() => scrollTo('products')}
              className="px-8 py-3.5 bg-white/80 backdrop-blur-sm border-2 border-[#2979D1]/20 text-[#2979D1] rounded-full text-base font-semibold hover:bg-white hover:border-[#2979D1]/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Our Products
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Floating Product Pills (Desktop only) */}
          <div ref={pillsRef} className="hidden lg:block absolute inset-0 pointer-events-none">
            {/* FactoryOS Pill */}
            <div className="floating-pill absolute top-[28%] left-[4%] bg-gradient-to-r from-[#2979D1] to-[#38B2EA] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/30 rotate-[-5deg]">
              <Factory size={16} />
              FactoryOS
            </div>
            
            {/* EduTech Pill */}
            <div className="floating-pill absolute top-[50%] right-[5%] bg-gradient-to-r from-[#7D3EC1] to-[#DB519A] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/30 rotate-[5deg]">
              <GraduationCap size={16} />
              EduTech
            </div>

            {/* Design Pill */}
            <div className="floating-pill absolute top-[65%] left-[10%] bg-[#DB519A] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-[#DB519A]/30 rotate-[-3deg]">
              <Sparkles size={14} />
              Design
            </div>
            
            {/* Engineering Pill */}
            <div className="floating-pill absolute top-[35%] right-[8%] bg-[#38B2EA] text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-[#38B2EA]/30 rotate-[3deg]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
              Engineering
            </div>
          </div>
        </div>

        {/* Product Preview Cards */}
        <div ref={cardsRef} className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-4">
          {/* FactoryOS Mini Card */}
          <a
            href="https://factory-1-9u9h.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-product-card group flex items-center gap-4 px-6 py-4 bg-white/80 backdrop-blur-xl border border-white/50 rounded-2xl shadow-lg shadow-blue-500/5 hover:shadow-xl hover:shadow-blue-500/15 hover:-translate-y-1 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2979D1] to-[#38B2EA] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Factory size={22} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#1a1a2e] text-[15px]">FactoryOS</span>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <p className="text-xs text-slate-400 font-medium">Factory Management Platform</p>
            </div>
            <ArrowRight size={16} className="text-slate-300 group-hover:text-[#2979D1] group-hover:translate-x-1 transition-all duration-300 ml-2" />
          </a>

          {/* EduTech Mini Card */}
          <div className="hero-product-card group flex items-center gap-4 px-6 py-4 bg-white/80 backdrop-blur-xl border border-white/50 rounded-2xl shadow-lg shadow-purple-500/5 hover:shadow-xl hover:shadow-purple-500/15 hover:-translate-y-1 transition-all duration-300 cursor-default w-full sm:w-auto">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7D3EC1] to-[#DB519A] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#1a1a2e] text-[15px]">EduTech App</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-600 text-[10px] font-bold uppercase tracking-wider">Soon</span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Tutor, Student & Admin Dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
