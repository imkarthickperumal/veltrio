'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  Mail,
  MessageSquare,
  ArrowUpRight,
  Clock,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const serviceOptions = [
  'Web Development',
  'Mobile App Dev',
  'UI/UX Design',
  'Cloud Solutions',
  'AI / ML Integration',
  'SEO & Marketing',
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedService, setSelectedService] = useState('Web Development')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current?.querySelectorAll('.contact-reveal') ?? [],
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        }
      )

      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          delay: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        }
      )

      if (badgeRef.current) {
        gsap.to(badgeRef.current, {
          y: -6,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value

    const rawText = `*New Website Inquiry*\n\n*Name:* ${name}\n*Email:* ${email}\n*Service Needed:* ${selectedService}\n*Message:* ${message}`
    const text = encodeURIComponent(rawText)

    setLoading(true)
    gsap.to(btnRef.current, {
      scale: 0.96,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power1.inOut',
    })
    await new Promise((r) => setTimeout(r, 500))
    setLoading(false)
    setSubmitted(true)

    window.open(`https://wa.me/919342226934?text=${text}`, '_blank')
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F5F8FF 55%, #EEF3FF 100%)',
      }}
    >
      {/* Atmospheric ambient glows */}
      <div
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-25 pointer-events-none animate-blob"
        style={{ background: 'radial-gradient(circle, #93C5FD 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full blur-3xl opacity-20 pointer-events-none animate-blob animation-delay-2000"
        style={{ background: 'radial-gradient(circle, #818CF8 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div ref={leftRef} className="lg:col-span-5 space-y-6">
            <div className="contact-reveal">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 text-[#2563EB] text-xs font-bold uppercase tracking-widest mb-4 shadow-xs">
                Get In Touch
              </div>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0F172A] mb-4 leading-tight tracking-tight">
                Let&apos;s Build{' '}
                <span className="gradient-text">Something Great</span>{' '}
                Together
              </h2>
              <p className="text-slate-600 text-[15px] leading-relaxed max-w-md">
                Have a project in mind or want a custom demo of MaintOrbit? Reach out and our engineering team will respond within 24 hours.
              </p>
            </div>

            {/* Live Availability Floating Pill */}
            <div
              ref={badgeRef}
              className="contact-reveal inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-[0_12px_32px_rgba(37,99,235,0.08)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-[#0F172A]">
                Available for new projects
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 border-l border-slate-200 pl-2.5">
                <Clock size={11} className="text-[#2563EB]" />
                &lt; 24h reply
              </span>
            </div>

            {/* Glassmorphic Contact Cards */}
            <div className="space-y-3.5">
              <div className="contact-reveal group bg-white/90 backdrop-blur-xl rounded-2xl p-4 border border-white shadow-[0_12px_36px_-12px_rgba(37,99,235,0.08)] hover:shadow-[0_18px_44px_-12px_rgba(37,99,235,0.16)] hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EEF3FF] flex items-center justify-center shrink-0 text-[#2563EB] group-hover:scale-105 transition-transform">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A] mb-0.5">Office Address</div>
                  <div className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Narayanapura, Udaya Nagar, Dooravani Nagar, Bengaluru, Karnataka 560016
                  </div>
                </div>
              </div>

              <a
                href="tel:+919342226934"
                className="contact-reveal group bg-white/90 backdrop-blur-xl rounded-2xl p-4 border border-white shadow-[0_12px_36px_-12px_rgba(37,99,235,0.08)] hover:shadow-[0_18px_44px_-12px_rgba(37,99,235,0.16)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EEF2FF] flex items-center justify-center shrink-0 text-[#4F46E5] group-hover:scale-105 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">Phone</div>
                    <div className="text-slate-500 text-sm">+91 93422 26934</div>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-[#2563EB] transition-colors" />
              </a>

              <a
                href="mailto:veltrioofficial@gmail.com"
                className="contact-reveal group bg-white/90 backdrop-blur-xl rounded-2xl p-4 border border-white shadow-[0_12px_36px_-12px_rgba(37,99,235,0.08)] hover:shadow-[0_18px_44px_-12px_rgba(37,99,235,0.16)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#E0F2FE] flex items-center justify-center shrink-0 text-[#0284C7] group-hover:scale-105 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">Email</div>
                    <div className="text-slate-500 text-sm">veltrioofficial@gmail.com</div>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-[#2563EB] transition-colors" />
              </a>

              <a
                href="https://wa.me/919342226934?text=Hi%20Veltrio%2C%20I%27d%20like%20to%20start%20a%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-reveal group bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] rounded-2xl p-4 text-white shadow-[0_14px_36px_-10px_rgba(125,62,193,0.35)] hover:shadow-[0_18px_44px_-10px_rgba(219,81,154,0.45)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Instant WhatsApp Chat</div>
                    <div className="text-xs text-white/80">Connect directly with our team</div>
                  </div>
                </div>
                <ArrowUpRight size={17} className="text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Glassmorphic Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center bg-white/95 backdrop-blur-xl rounded-[2rem] p-12 border border-white text-center shadow-[0_24px_64px_-20px_rgba(37,99,235,0.14)] min-h-[460px]">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5">
                  <CheckCircle2 size={36} className="text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-2 font-display">
                  Redirecting to WhatsApp!
                </h3>
                <p className="text-slate-500 text-sm max-w-sm mb-6">
                  Please complete sending your inquiry in WhatsApp. Our team will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#EEF3FF] text-[#2563EB] text-xs font-bold hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="bg-white/95 backdrop-blur-xl rounded-[2rem] p-7 sm:p-10 border border-white shadow-[0_24px_64px_-20px_rgba(37,99,235,0.14)] space-y-6 relative overflow-hidden"
              >
                {/* Top subtle gradient accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#38B2EA] via-[#7D3EC1] to-[#DB519A]" />

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#0F172A] mb-1 font-display">
                      Send a Message
                    </h3>
                    <p className="text-slate-500 text-sm">
                      Tell us about your project and pick a service below.
                    </p>
                  </div>
                </div>

                {/* Interactive Service Pills */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Service Needed
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((svc) => {
                      const active = selectedService === svc
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => setSelectedService(svc)}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                            active
                              ? 'bg-gradient-to-r from-[#2979D1] to-[#7D3EC1] text-white shadow-md shadow-purple-500/25'
                              : 'bg-[#F5F8FF] text-slate-600 border border-slate-200/70 hover:border-blue-200 hover:text-[#2979D1]'
                          }`}
                        >
                          {svc}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Karthick"
                      className="w-full bg-[#F8FAFF] border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-[#0F172A] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      className="w-full bg-[#F8FAFF] border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-[#0F172A] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Share your goals, timeline, or ideas..."
                    className="w-full bg-[#F8FAFF] border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-[#0F172A] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all outline-none resize-none"
                  />
                </div>

                <button
                  ref={btnRef}
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] text-white rounded-full font-bold text-sm tracking-wide shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/35 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="31.4"
                        strokeDashoffset="10"
                      />
                    </svg>
                  ) : (
                    <>
                      Send Message via WhatsApp
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
