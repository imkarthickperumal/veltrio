'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  { q: 'What is digital marketing?', a: 'Digital marketing encompasses all online marketing strategies — SEO, social media, email, PPC, content marketing — used to reach and engage your target audience effectively.' },
  { q: 'How does SEO affect your sales?', a: 'SEO drives organic traffic to your website, increasing visibility and attracting high-intent visitors who are more likely to convert into paying customers.' },
  { q: 'How to start an SEO Campaign?', a: 'We start with a full audit of your website, competitor analysis, keyword research, and then implement on-page and off-page optimizations tailored to your business goals.' },
  { q: 'What do I need to start your marketing?', a: 'Just a brief about your business goals, target audience, and budget. We handle the rest — from strategy to execution and reporting.' },
]

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const faqRef = useRef<HTMLDivElement>(null)
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        faqRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: faqRef.current, start: 'top 80%' } }
      )
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 50, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-white">
      {/* ── FAQ Section ── */}
      <div className="py-20 max-w-7xl mx-auto px-6">
        <div ref={faqRef} className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left label */}
          <div>
            <span className="section-label">Any Questions?</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1a1a2e] leading-tight">
              Few Questions<br />Clients Normally<br />Ask Us
            </h2>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-black/[0.08] rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left gap-4"
                >
                  <span className="text-sm font-bold text-[#1a1a2e]">{faq.q}</span>
                  <ChevronDown
                    size={17}
                    className={`shrink-0 text-[#F97316] transition-transform duration-300 ${openIdx === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openIdx === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA Orange Banner ── */}
      <div className="pb-8 px-6">
        <div
          ref={ctaRef}
          className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden hero-gradient px-8 py-14 text-center"
        >
          {/* Decorative shapes */}
          <div className="absolute top-3 left-[8%] opacity-40 doodle-float pointer-events-none">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="22" stroke="white" strokeWidth="2.5"/>
            </svg>
          </div>
          <div className="absolute bottom-4 right-[10%] opacity-60 doodle-float-med pointer-events-none">
            <svg width="44" height="44" viewBox="0 0 52 52" fill="#FCD34D">
              <path d="M26 2l4.5 16.5L47 14l-10.5 12L52 37l-17-1.5L30 52l-4-15.5L8 47l9.5-12.5L2 22l16.5 3z"/>
            </svg>
          </div>
          <div className="absolute top-5 right-[20%] opacity-30 pointer-events-none">
            <svg width="70" height="24" viewBox="0 0 80 28" fill="none">
              <path d="M2 14 C12 4, 22 24, 32 14 C42 4, 52 24, 62 14 C72 4, 76 20, 78 14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>

          <p className="text-white/70 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Have an idea? Let's build it.
          </p>
          <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-white mb-3 leading-tight">
            Get Started with Veltrio<br />
            <span className="text-[#FCD34D]">Grow More Faster</span>
          </h2>
          <p className="text-white/70 text-sm mb-8 max-w-md mx-auto">
            There&apos;s never a dull moment at Veltrio. Submit a project request.
          </p>

          {/* Email capture */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 w-full px-5 py-3.5 rounded-full text-sm bg-white/90 text-[#1a1a2e] placeholder-slate-400 outline-none focus:ring-2 focus:ring-white/60 font-medium"
            />
            <button className="btn-primary px-7 py-3.5 text-sm whitespace-nowrap">
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
