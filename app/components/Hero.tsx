'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import {
  Phone,
  ArrowRight,
  Star,
  Factory,
  Sparkles,
  Code2,
  Smartphone,
  Cloud,
  Cpu,
  CheckCircle2,
  Calendar,
  ExternalLink,
  MessageSquare,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const weeklyBars = [
  { day: 'Mon', height: '32%', active: false },
  { day: 'Tue', height: '48%', active: false },
  { day: 'Wed', height: '38%', active: false },
  { day: 'Thu', height: '65%', active: false },
  { day: 'Fri', height: '90%', active: true },
  { day: 'Sat', height: '58%', active: false },
  { day: 'Sun', height: '72%', active: false },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const [toggleOn, setToggleOn] = useState(true)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 })
      tl.fromTo(
        headRef.current?.querySelectorAll('.hero-item') ?? [],
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
      )

      const cards = cardsRef.current?.querySelectorAll('.hero-bento-card')
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            delay: 0.45,
          }
        )
        cards.forEach((card, idx) => {
          gsap.to(card, {
            y: idx % 2 === 0 ? -7 : -10,
            duration: 3.2 + idx * 0.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 1.1 + idx * 0.25,
          })
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) gsap.to(window, { duration: 1.1, scrollTo: { y: el, offsetY: 80 }, ease: 'power3.inOut' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-24 pb-8 sm:pb-10 overflow-hidden flex flex-col justify-center"
      style={{
        background:
          'linear-gradient(180deg, #E2ECFF 0%, #EDF0FF 42%, #F6F4FF 80%, #FFFFFF 100%)',
      }}
    >
      {/* Soft atmospheric radial glows tinted with Veltrio logo colors */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 48% at 18% 25%, rgba(56, 178, 234, 0.25) 0%, transparent 65%), radial-gradient(ellipse 55% 45% at 85% 22%, rgba(125, 62, 193, 0.2) 0%, transparent 60%), radial-gradient(ellipse 45% 40% at 75% 65%, rgba(219, 81, 154, 0.14) 0%, transparent 65%), radial-gradient(ellipse 50% 45% at 50% 55%, rgba(255, 255, 255, 0.7) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        {/* Floating left badge (desktop) */}
        <div className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-white shadow-[0_12px_32px_rgba(37,99,235,0.1)] absolute left-6 top-24 doodle-float-med">
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#2979D1] to-[#7D3EC1] flex items-center justify-center text-white">
            <Code2 size={14} />
          </span>
          <span className="text-xs font-semibold text-slate-800 pr-1">Web &amp; Mobile Apps</span>
        </div>

        {/* Floating right badge (desktop) */}
        <div className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-[0_12px_32px_rgba(37,99,235,0.1)] absolute right-6 top-20 doodle-float">
          <span className="w-8 h-8 rounded-xl bg-[#EEF3FF] flex items-center justify-center text-[#2979D1]">
            <Factory size={16} />
          </span>
          <div className="text-left pr-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-900">MaintOrbit</span>
              <CheckCircle2 size={12} className="text-[#2979D1]" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">CMMS Platform</p>
          </div>
        </div>

        {/* Center Hero Copy */}
        <div ref={headRef} className="text-center max-w-4xl mx-auto flex flex-col items-center">
          {/* Top White Pill Badge */}
          <div className="hero-item mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white shadow-[0_4px_20px_rgba(37,99,235,0.08)]">
              <Sparkles size={14} className="text-[#2979D1]" />
              <span className="text-xs font-semibold text-slate-700 tracking-tight">
                Digital Product &amp; Software Engineering Agency
              </span>
            </div>
          </div>

          {/* Headline with interactive toggle switch inside "Growth" */}
          <h1 className="hero-item font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.06] text-[#0B0F19] tracking-tight mb-3">
            <span className="inline-flex items-center justify-center">
              <span>Gr</span>
              <button
                type="button"
                onClick={() => setToggleOn((v) => !v)}
                aria-label="Toggle growth switch"
                className={`relative inline-flex items-center mx-1.5 sm:mx-2.5 w-20 sm:w-28 md:w-32 h-10 sm:h-14 md:h-16 rounded-full p-1.5 transition-all duration-300 cursor-pointer shadow-inner align-middle ${
                  toggleOn
                    ? 'bg-gradient-to-r from-[#38B2EA] via-[#7D3EC1] to-[#DB519A]'
                    : 'bg-slate-200'
                }`}
              >
                <span
                  className={`w-7 h-7 sm:w-11 sm:h-11 md:w-13 md:h-13 rounded-full bg-white shadow-md transition-transform duration-300 ${
                    toggleOn ? 'translate-x-0' : 'translate-x-10 sm:translate-x-14 md:translate-x-16'
                  }`}
                />
              </button>
              <span>wth</span>
            </span>
            <br />
            <span className="text-4xl md:text-5xl font-bold text-[#0F172A] tracking-tight mt-1.5 inline-block">
              of your Business
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-item text-slate-600 text-base md:text-lg leading-relaxed mb-6 max-w-2xl px-4">
            We&apos;re a digital-first agency turning bold ideas into scalable web, mobile, AI, and cloud products — creators of MaintOrbit CMMS.
          </p>

          {/* Dual Pill CTAs */}
          <div className="hero-item flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8 w-full sm:w-auto">
            <button
              onClick={() => scrollTo('contact')}
              className="px-7 py-3 bg-white text-[#0F172A] border border-slate-200/80 rounded-full text-sm font-semibold shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_28px_rgba(37,99,235,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer"
            >
              <Phone size={15} className="text-[#2979D1]" />
              Book a Free Call
            </button>
            <a
              href="https://maintorbit.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] text-white rounded-full text-sm font-semibold shadow-[0_10px_28px_rgba(125,62,193,0.3)] hover:shadow-[0_14px_32px_rgba(219,81,154,0.38)] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer"
            >
              Explore MaintOrbit
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        {/* Bottom 3-Card Bento Showcase Row (full max-w-7xl width) */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch w-full"
        >
          {/* Left Bento Card: Delivery & Rating */}
          <div className="hero-bento-card md:col-span-4 w-full flex flex-col justify-between gap-3">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-white shadow-[0_20px_50px_-15px_rgba(37,99,235,0.1)] flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 bg-[#F5F8FF] rounded-2xl p-3.5 mb-3">
                <div className="flex items-end gap-1.5 h-12">
                  <div className="w-2 h-8 rounded-full bg-gradient-to-t from-[#E0E7FF] to-[#818CF8]" />
                  <div className="w-2 h-10 rounded-full bg-gradient-to-t from-[#E0E7FF] to-[#6366F1]" />
                  <div className="w-2 h-7 rounded-full bg-gradient-to-t from-[#E0E7FF] to-[#818CF8]" />
                  <div className="w-2 h-12 rounded-full bg-gradient-to-t from-[#DBEAFE] to-[#2979D1]" />
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-500">Client Impact</p>
                  <p className="text-3xl font-bold text-[#0F172A] font-display">
                    {toggleOn ? '64%' : '48%'}
                  </p>
                </div>
              </div>

              <p className="text-xs font-semibold text-slate-500 mb-2">Core Capabilities</p>
              <div className="flex items-center justify-between gap-2">
                {[
                  { icon: Code2, label: 'Web' },
                  { icon: Smartphone, label: 'Mobile' },
                  { icon: Cloud, label: 'Cloud' },
                  { icon: Cpu, label: 'AI/ML' },
                ].map((item) => (
                  <div
                    key={item.label}
                    title={item.label}
                    className="w-9 h-9 rounded-full bg-[#F5F8FF] border border-slate-100 flex items-center justify-center text-slate-700 hover:text-[#2979D1] hover:border-blue-200 transition-colors"
                  >
                    <item.icon size={15} />
                  </div>
                ))}
              </div>
            </div>

            {/* Client Rating Strip */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/80 backdrop-blur-md border border-white shadow-[0_12px_32px_rgba(37,99,235,0.06)]">
              <div className="flex items-center gap-0.5 text-amber-400">
                <Star size={13} fill="#F59E0B" color="#F59E0B" />
                <Star size={13} fill="#F59E0B" color="#F59E0B" />
                <Star size={13} fill="#F59E0B" color="#F59E0B" />
                <Star size={13} fill="#F59E0B" color="#F59E0B" />
                <Star size={13} fill="#F59E0B" color="#F59E0B" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <p className="text-sm font-bold text-[#0F172A] leading-none">4.8 Rating</p>
                <p className="text-xs text-slate-500">· Delighted Clients</p>
              </div>
            </div>
          </div>

          {/* Center Bento Card: MaintOrbit Flagship Showcase */}
          <div className="hero-bento-card md:col-span-4 w-full bg-white/90 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-white shadow-[0_20px_50px_-15px_rgba(37,99,235,0.12)] flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF3FF] text-[#2979D1] text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Platform
              </span>
              <a
                href="https://maintorbit.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-slate-500 hover:text-[#2979D1] inline-flex items-center gap-1 transition-colors"
              >
                maintorbit.com
                <ExternalLink size={11} />
              </a>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#EEF3FF] via-[#E0E7FF]/70 to-[#F8FAFF] p-4 border border-blue-100/80 flex-1 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2979D1] to-[#38B2EA] flex items-center justify-center text-white shadow-md shadow-blue-500/25 mb-2.5">
                  <Factory size={18} />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] font-display">MaintOrbit</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Complete Factory Maintenance &amp; CMMS Operations — assets, work orders, and preventive schedules.
                </p>
              </div>

              <div className="flex items-center justify-center gap-2.5 mt-3.5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo('contact')
                  }}
                  aria-label="Book a call"
                  className="w-9 h-9 rounded-full bg-white text-slate-700 hover:text-[#2979D1] shadow-sm flex items-center justify-center transition-colors"
                >
                  <Phone size={14} />
                </a>
                <a
                  href="https://maintorbit.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#2979D1] to-[#7D3EC1] text-white text-xs font-semibold shadow-md shadow-purple-500/25 transition-all hover:opacity-95 inline-flex items-center gap-1.5"
                >
                  Launch App
                  <ArrowRight size={12} />
                </a>
                <a
                  href="https://wa.me/919342226934?text=Hi%20Veltrio%2C%20I%27d%20like%20to%20know%20more%20about%20MaintOrbit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  className="w-9 h-9 rounded-full bg-white text-slate-700 hover:text-[#2979D1] shadow-sm flex items-center justify-center transition-colors"
                >
                  <MessageSquare size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Bento Card: Velocity / Sprint Bar Chart */}
          <div className="hero-bento-card md:col-span-4 w-full flex flex-col justify-between gap-2.5">
            <p className="text-xs text-slate-500 text-center px-2 leading-snug">
              Scale your digital operations with modern engineering and clean design.
            </p>
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-white shadow-[0_20px_50px_-15px_rgba(37,99,235,0.1)] flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-slate-600">Velocity</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Calendar size={12} />
                    Last 7 days
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-[#0F172A] font-display">24.9</span>
                  <span className="text-xs text-slate-500 leading-tight">
                    Sprints Delivered
                  </span>
                </div>
              </div>

              <div className="relative pt-4">
                <div className="grid grid-cols-7 gap-2 items-end h-16">
                  {weeklyBars.map((bar) => (
                    <div key={bar.day} className="flex flex-col items-center h-full justify-end gap-1.5 relative">
                      {bar.active && (
                        <span className="absolute -top-5 px-2 py-0.5 rounded-md bg-[#0F172A] text-white text-[9px] font-semibold whitespace-nowrap shadow-sm">
                          Peak
                        </span>
                      )}
                      <div
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          bar.active
                            ? 'bg-gradient-to-t from-[#2979D1] via-[#7D3EC1] to-[#DB519A]'
                            : 'bg-[#E0E7FF] hover:bg-[#C7D2FE]'
                        }`}
                        style={{ height: bar.height }}
                      />
                      <span className="text-[10px] font-medium text-slate-500">{bar.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
