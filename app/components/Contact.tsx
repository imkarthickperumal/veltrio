'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Send, CheckCircle2, Mail } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      )
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.15, scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const service = (form.elements.namedItem('service') as HTMLSelectElement).value
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value

    // Format message for WhatsApp
    const rawText = `*New Website Inquiry*\n\n*Name:* ${name}\n*Email:* ${email}\n*Service Needed:* ${service}\n*Message:* ${message}`
    const text = encodeURIComponent(rawText)

    setLoading(true)
    gsap.to(btnRef.current, { scale: 0.96, duration: 0.1, yoyo: true, repeat: 1, ease: 'power1.inOut' })
    await new Promise(r => setTimeout(r, 600))
    setLoading(false)
    setSubmitted(true)
    
    window.open(`https://wa.me/919342226934?text=${text}`, '_blank')
  }

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-[#F8F9FC] relative overflow-hidden">
      {/* Deco blob */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-[0.08] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14">
          {/* Left */}
          <div ref={leftRef}>
            <span className="section-label">Get In Touch</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1a1a2e] mb-5 leading-tight">
              Let&apos;s Build{' '}
              <span className="gradient-text">Something Great</span>{' '}
              Together
            </h2>
            <p className="text-slate-500 leading-relaxed mb-10 max-w-md">
              Have a project in mind or just want to chat? Drop us a message and we&apos;ll get back to you within 24 hours.
            </p>

            {/* Contact info */}
            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] border border-[#FCD34D]/30 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[#F97316]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1a1a2e] mb-1">Address</div>
                  <div className="text-slate-500 text-sm leading-relaxed">
                    Narayanapura, Udaya Nagar, Dooravani Nagar,<br />
                    Bengaluru, Karnataka 560016
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F0FDF4] border border-[#22C55E]/20 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#22C55E]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1a1a2e] mb-1">Phone</div>
                  <a href="tel:+919342226934" className="text-slate-500 text-sm hover:text-[#F97316] transition-colors">
                    +91 93422 26934
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EEF2FF] border border-[#1a56ff]/20 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-[#1a56ff]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1a1a2e] mb-1">Email</div>
                  <a href="mailto:veltrioofficial@gmail.com" className="text-slate-500 text-sm hover:text-[#1a56ff] transition-colors">
                    veltrioofficial@gmail.com
                  </a>
                </div>
              </div>
            </div>


          </div>

          {/* Right: Form */}
          {submitted ? (
            <div className="flex flex-col items-center justify-center bg-white rounded-3xl p-12 border border-[#22C55E]/20 text-center shadow-sm">
              <CheckCircle2 size={56} className="text-[#22C55E] mb-5" />
              <h3 className="text-2xl font-bold text-[#1a1a2e] mb-3">Redirecting to WhatsApp!</h3>
              <p className="text-slate-500">
                Please complete your message in WhatsApp.
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-white rounded-[2rem] p-8 lg:p-10 border border-slate-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold text-[#1a1a2e] mb-1 font-display">Send a Message</h3>
                <p className="text-slate-500 text-sm">Fill out the form below and we will get back to you.</p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-bold text-slate-700 uppercase tracking-wide">Your Name</label>
                  <input type="text" name="name" required placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:bg-white focus:ring-2 focus:ring-[#2979D1]/20 focus:border-[#2979D1] transition-all outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-bold text-slate-700 uppercase tracking-wide">Email Address</label>
                  <input type="email" name="email" required placeholder="john@company.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:bg-white focus:ring-2 focus:ring-[#2979D1]/20 focus:border-[#2979D1] transition-all outline-none" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-slate-700 uppercase tracking-wide">Services Needed</label>
                <div className="relative">
                  <select name="service" required defaultValue="" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:bg-white focus:ring-2 focus:ring-[#2979D1]/20 focus:border-[#2979D1] transition-all outline-none appearance-none text-slate-600">
                    <option value="" disabled>Select a service...</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Web Development">Web Development</option>
                    <option value="App Development">App Development</option>
                    <option value="SEO & Marketing">SEO & Marketing</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-slate-700 uppercase tracking-wide">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:bg-white focus:ring-2 focus:ring-[#2979D1]/20 focus:border-[#2979D1] transition-all outline-none resize-none"
                />
              </div>

              <button
                ref={btnRef}
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-[#2979D1] to-[#38B2EA] text-white rounded-xl font-bold text-sm tracking-wide hover:shadow-lg hover:shadow-[#2979D1]/30 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4" strokeDashoffset="10" />
                  </svg>
                ) : (
                  <>
                    Send Message
                    <Send size={17} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
