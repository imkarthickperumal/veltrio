'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { Phone, ArrowRight, Star, Factory, GraduationCap } from 'lucide-react'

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
    <section id="home" ref={sectionRef} className="relative pt-24 sm:pt-28 pb-20 sm:pb-24 overflow-hidden flex flex-col justify-center min-h-[75vh]">

      {/* Multi-gradient background using logo colors */}
      <div className="absolute inset-0 z-0" style={{
        background: 'linear-gradient(135deg, #0d0d2b 0%, #1a1060 20%, #2979D1 45%, #7D3EC1 70%, #DB519A 100%)',
      }} />

      {/* Radial glow blobs for depth */}
      <div className="absolute inset-0 z-0" style={{
        background: 'radial-gradient(ellipse 80% 60% at 20% 30%, rgba(41,121,209,0.45) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 20%, rgba(56,178,234,0.35) 0%, transparent 55%), radial-gradient(ellipse 70% 60% at 60% 80%, rgba(125,62,193,0.4) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 90% 70%, rgba(219,81,154,0.35) 0%, transparent 55%)',
      }} />

      {/* Light noise/grain texture overlay for premium feel */}
      <div className="absolute inset-0 z-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundSize: '128px',
      }} />

      {/* Bottom fade to white for smooth section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-40 z-0" style={{
        background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.15))',
      }} />

      {/* Subtle animated gradient blobs */}
      <div className="absolute top-1/4 -left-20 md:-left-40 w-[400px] h-[400px] bg-[#4A66F5] rounded-full opacity-10 blur-[140px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute top-1/4 -right-10 md:-right-20 w-[350px] h-[350px] bg-[#FFD166] rounded-full opacity-10 blur-[120px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>
      <div className="absolute -bottom-40 right-1/4 w-[400px] h-[400px] bg-[#7D3EC1] rounded-full opacity-8 blur-[160px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-[15%] right-[8%] w-16 h-16 rounded-2xl border-2 border-white/20 rotate-12 doodle-float z-0 pointer-events-none hidden lg:block" />
      <div className="absolute bottom-[20%] left-[5%] w-12 h-12 rounded-full border-2 border-white/20 doodle-float-med z-0 pointer-events-none hidden lg:block" />
      <div className="absolute top-[40%] right-[3%] w-3 h-3 rounded-full bg-white opacity-40 doodle-float z-0 pointer-events-none hidden lg:block" />
      <div className="absolute top-[25%] left-[12%] w-2 h-2 rounded-full bg-white opacity-30 doodle-float-med z-0 pointer-events-none hidden lg:block" />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div ref={headRef} className="text-center max-w-4xl mx-auto flex flex-col items-center">

          {/* Rating Badge */}
          <div className="hero-item flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 shadow-sm">
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              <span className="text-xs font-medium text-white/80 ml-1">
                4.8 Rating from delighted clients
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="hero-item font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-white tracking-tight mb-4">
            <span className="text-white">Creating Powerful Digital</span>
            <br />
            <span className="text-white/90">Experiences That Drive </span>
            <span className="relative inline-block" style={{ background: 'linear-gradient(90deg, #38B2EA, #DB519A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Success
            </span>
          </h1>

          <p className="hero-item text-white/70 text-sm md:text-base leading-relaxed mb-7 max-w-xl px-4">
            We&apos;re a digital-first startup agency turning ideas into exceptional digital experiences—focused on web, mobile, and AI.
          </p>

          {/* CTAs */}
          <div className="hero-item flex flex-col sm:flex-row items-center justify-center gap-3 mb-2 w-full sm:w-auto z-10">
            <button
              onClick={() => scrollTo('contact')}
              className="px-7 py-3 bg-gradient-to-r from-[#2979D1] to-[#1f5bb0] text-white rounded-full text-base font-bold hover:shadow-xl hover:shadow-[#2979D1]/30 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Phone size={16} />
              Book a Free Call
            </button>
            <button
              onClick={() => scrollTo('products')}
              className="px-7 py-3 bg-white/15 backdrop-blur-sm border-2 border-white/30 text-white rounded-full text-sm font-semibold hover:bg-white/25 hover:border-white/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Our Products
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Product Preview Cards */}
        <div ref={cardsRef} className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-2">
          {/* MaintOrbit Mini Card */}
          <a
            href="https://maintorbit.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-product-card group flex items-center gap-4 px-6 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg shadow-blue-500/10 hover:shadow-xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2979D1] to-[#38B2EA] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Factory size={22} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-[15px]">MaintOrbit</span>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <p className="text-xs text-white/60 font-medium">Factory Maintenance Platform</p>
            </div>
            <ArrowRight size={16} className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 ml-2" />
          </a>

          {/* EduTech Mini Card */}
          <div className="hero-product-card group flex items-center gap-4 px-6 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg shadow-purple-500/10 hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 cursor-default w-full sm:w-auto">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7D3EC1] to-[#DB519A] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-[15px]">EduTech App</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider">Soon</span>
              </div>
              <p className="text-xs text-white/60 font-medium">Tutor, Student & Admin Dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
