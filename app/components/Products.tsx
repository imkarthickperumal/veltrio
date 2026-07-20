'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Factory,
  BarChart3,
  Clock,
  Wrench,
  ClipboardList,
  Bell,
  FileText,
  GraduationCap,
  BookOpen,
  Users,
  LayoutDashboard,
  School,
  Award,
  ArrowRight,
  ExternalLink,
  Sparkles,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const factoryFeatures = [
  { icon: LayoutDashboard, label: 'CMMS' },
  { icon: Wrench, label: 'Corrective Maintenance' },
  { icon: ClipboardList, label: 'Work Order' },
  { icon: Clock, label: 'Maintenance Scheduling' },
  { icon: FileText, label: 'Reports' },
  { icon: Factory, label: 'Asset management' },
]

const eduFeatures = [
  { icon: BookOpen, label: 'Tutor App' },
  { icon: GraduationCap, label: 'Student App' },
  { icon: LayoutDashboard, label: 'Admin Dashboard' },
  { icon: School, label: 'Institution Management' },
  { icon: Users, label: 'Coaching Centre Ready' },
  { icon: Award, label: 'Exam Prep (NEET, TNPSC, TRB)' },
]

export default function Products() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const card1Ref = useRef<HTMLDivElement>(null)
  const card2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        card1Ref.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card1Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        card2Ref.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card2Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Animate feature badges
      const badges = sectionRef.current?.querySelectorAll('.feat-badge')
      if (badges) {
        gsap.fromTo(
          badges,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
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
      className="pt-8 pb-14 md:pt-12 md:pb-20 bg-white relative overflow-hidden"
    >
      {/* Background decorations */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.04] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, #2979D1 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.04] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, #7D3EC1 0%, transparent 70%)',
        }}
      />

      {/* Floating dots pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-[15%] w-2 h-2 rounded-full bg-[#2979D1] opacity-20 doodle-float" />
        <div className="absolute top-40 left-[10%] w-3 h-3 rounded-full bg-[#DB519A] opacity-15 doodle-float-med" />
        <div className="absolute bottom-32 right-[25%] w-2.5 h-2.5 rounded-full bg-[#7D3EC1] opacity-20 doodle-float" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div ref={headRef} className="text-center mb-8 md:mb-10">
          <span className="section-label">Our Products</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1a1a2e] mb-4">
            Built by Veltrio, Trusted by
            <br className="hidden sm:block" />
            <span className="gradient-text"> Businesses</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Production-ready platforms designed to solve real problems — from factory floors to classrooms.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* MaintOrbit Card */}
          <div
            ref={card1Ref}
            className="group relative rounded-3xl border border-slate-100 bg-gradient-to-br from-white via-white to-blue-50/50 p-8 md:p-10 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#2979D1]/5 to-[#38B2EA]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              {/* Icon + badge */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2979D1] to-[#38B2EA] flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Factory size={26} className="text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-bold text-[#1a1a2e] font-display">
                      MaintOrbit
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[11px] font-bold uppercase tracking-wider">
                      Live
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 font-medium mt-0.5">
                    Factory Maintenance Platform
                  </p>
                </div>
              </div>

              {/* Description */}
              <h4 className="text-xl md:text-2xl font-bold text-[#1a1a2e] leading-snug mb-4">
                One Platform.
                <br />
                Complete Maintenance
                <br />
                <span className="text-[#2979D1]">Operations.</span>
              </h4>
              <p className="text-slate-500 text-[15px] leading-relaxed mb-8">
                Manage assets, work orders, inspections, and preventive maintenance from one system. MaintOrbit gives your maintenance team a single place to plan, assign, and track every job — across every asset and site.
              </p>

              {/* Feature badges */}
              <div className="mb-8">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles size={12} />
                  Everything your factory needs
                </p>
                <div className="flex flex-wrap gap-2">
                  {factoryFeatures.map((f) => (
                    <div
                      key={f.label}
                      className="feat-badge flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-100 text-sm font-medium text-slate-600 hover:border-blue-200 hover:bg-blue-50/50 hover:text-[#2979D1] transition-all duration-200 cursor-default"
                    >
                      <f.icon size={15} className="opacity-60" />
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
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#2979D1] to-[#38B2EA] text-white text-sm font-bold hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore MaintOrbit
                <ExternalLink size={15} />
              </a>
            </div>
          </div>

          {/* EduTech Card */}
          <div
            ref={card2Ref}
            className="group relative rounded-3xl border border-slate-100 bg-gradient-to-br from-white via-white to-purple-50/50 p-8 md:p-10 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1"
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#7D3EC1]/5 to-[#DB519A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              {/* Icon + badge */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7D3EC1] to-[#DB519A] flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <GraduationCap size={26} className="text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-bold text-[#1a1a2e] font-display">
                      EduTech App
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[11px] font-bold uppercase tracking-wider">
                      Coming Soon
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 font-medium mt-0.5">
                    Complete Education Platform
                  </p>
                </div>
              </div>

              {/* Description */}
              <h4 className="text-xl md:text-2xl font-bold text-[#1a1a2e] leading-snug mb-4">
                A complete digital platform
                <br />
                <span className="text-[#7D3EC1]">for modern education</span>
              </h4>
              <p className="text-slate-500 text-[15px] leading-relaxed mb-8">
                Tutor App, Student App, and Admin Dashboard — built for small
                and medium scale institutions and coaching centres. Perfect for
                TN TRB, NEET, and TNPSC coaching centres that want to go
                digital.
              </p>

              {/* Feature badges */}
              <div className="mb-8">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles size={12} />
                  Complete ecosystem
                </p>
                <div className="flex flex-wrap gap-2">
                  {eduFeatures.map((f) => (
                    <div
                      key={f.label}
                      className="feat-badge flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-100 text-sm font-medium text-slate-600 hover:border-purple-200 hover:bg-purple-50/50 hover:text-[#7D3EC1] transition-all duration-200 cursor-default"
                    >
                      <f.icon size={15} className="opacity-60" />
                      {f.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#7D3EC1] to-[#DB519A] text-white text-sm font-bold hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300 cursor-default opacity-90">
                Coming Soon
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
