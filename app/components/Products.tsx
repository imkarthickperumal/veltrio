'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Factory,
  Clock,
  Wrench,
  ClipboardList,
  FileText,
  LayoutDashboard,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Activity,
  ShieldCheck,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const factoryFeatures = [
  { icon: LayoutDashboard, label: 'CMMS' },
  { icon: Wrench, label: 'Corrective Maintenance' },
  { icon: ClipboardList, label: 'Work Order' },
  { icon: Clock, label: 'Maintenance Scheduling' },
  { icon: FileText, label: 'Reports' },
  { icon: Factory, label: 'Asset Management' },
]

const opsMetrics = [
  { label: 'Preventive Compliance', value: '98.4%', bar: '92%' },
  { label: 'Work Order Resolution', value: '3.2x Faster', bar: '84%' },
  { label: 'Asset Uptime', value: '99.7%', bar: '96%' },
]

export default function Products() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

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

      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      )

      const bars = sectionRef.current?.querySelectorAll('.ops-bar-fill')
      if (bars) {
        gsap.fromTo(
          bars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardRef.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-20 md:py-24 bg-white relative overflow-hidden"
    >
      {/* Soft atmospheric accents */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.08] pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.08] pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div ref={headRef} className="text-center mb-12 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EEF3FF] border border-blue-100 text-[#2563EB] text-xs font-bold uppercase tracking-widest mb-4">
            Our Flagship Product
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0F172A] mb-4 tracking-tight">
            Built by Veltrio, Trusted by{' '}
            <span className="gradient-text">Factories</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto">
            Production-ready CMMS software engineered to eliminate downtime and streamline maintenance operations.
          </p>
        </div>

        {/* MaintOrbit Featured Showcase */}
        <div
          ref={cardRef}
          className="relative rounded-[2rem] border border-blue-100/80 bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF3FF] p-8 md:p-12 shadow-[0_24px_64px_-20px_rgba(37,99,235,0.12)] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2979D1] via-[#7D3EC1] to-[#DB519A] flex items-center justify-center shadow-lg shadow-purple-500/25">
                  <Factory size={26} className="text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-2xl font-bold text-[#0F172A] font-display">
                      MaintOrbit
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 font-medium mt-0.5">
                    Factory Maintenance &amp; CMMS Platform
                  </p>
                </div>
              </div>

              <h4 className="text-2xl md:text-3xl font-bold text-[#0F172A] leading-snug mb-4 font-display">
                One Platform. Complete Maintenance{' '}
                <span className="text-[#2563EB]">Operations.</span>
              </h4>
              <p className="text-slate-600 text-[15px] leading-relaxed mb-8 max-w-2xl">
                Manage assets, work orders, inspections, and preventive maintenance from one unified system. MaintOrbit gives your maintenance team a single place to plan, assign, and track every job — across every machine and plant site.
              </p>

              {/* Feature badges */}
              <div className="mb-8">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles size={12} className="text-[#2563EB]" />
                  Everything your factory needs
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {factoryFeatures.map((f) => (
                    <div
                      key={f.label}
                      className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 text-sm font-medium text-slate-700 shadow-xs hover:border-blue-200 hover:text-[#2563EB] transition-all duration-200 cursor-default"
                    >
                      <f.icon size={15} className="text-[#2563EB]" />
                      {f.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <a
                href="https://maintorbit.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2979D1] via-[#7D3EC1] to-[#DB519A] text-white text-sm font-semibold shadow-lg shadow-purple-500/25 hover:-translate-y-0.5 transition-all duration-200"
              >
                Explore MaintOrbit
                <ExternalLink size={15} />
              </a>
            </div>

            {/* Right Visual Preview Card (matching reference glassmorphic dashboard style) */}
            <div className="lg:col-span-5">
              <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 border border-white shadow-[0_20px_50px_-15px_rgba(37,99,235,0.14)] space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF3FF] flex items-center justify-center text-[#2563EB]">
                      <Activity size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">Plant Telemetry</p>
                      <p className="text-[11px] text-slate-400">Real-time CMMS Overview</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF3FF] text-[#2563EB] text-[11px] font-semibold">
                    <ShieldCheck size={12} />
                    Active
                  </span>
                </div>

                <div className="space-y-4">
                  {opsMetrics.map((m) => (
                    <div key={m.label} className="bg-[#F8FAFF] rounded-2xl p-4 border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-600">{m.label}</span>
                        <span className="text-sm font-bold text-[#2563EB]">{m.value}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200/70 overflow-hidden">
                        <div
                          className="ops-bar-fill origin-left h-full rounded-full bg-gradient-to-r from-[#38B2EA] via-[#7D3EC1] to-[#DB519A]"
                          style={{ width: m.bar }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    Multi-site ready
                  </span>
                  <span className="font-semibold text-[#0F172A]">Cloud &amp; Mobile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
