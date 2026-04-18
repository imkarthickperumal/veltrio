'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const posts = [
  {
    category: 'Technology · Business',
    title: 'Using Backlighting to Enhance Your Images',
    date: 'April 10, 2026',
    img: null,
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    accent: '#1a56ff',
  },
  {
    category: 'Technology · Business',
    title: 'How AI Is Reshaping Digital Marketing Strategy',
    date: 'April 5, 2026',
    img: null,
    gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    accent: '#22C55E',
  },
  {
    category: 'Technology · Business',
    title: 'Top Cloud Solutions for Growing Startups in 2026',
    date: 'March 28, 2026',
    img: null,
    gradient: 'linear-gradient(135deg, #1a0020 0%, #2d0040 100%)',
    accent: '#F97316',
  },
]

export default function Blog() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headRef.current, start: 'top 85%' },
        }
      )
      const cards = cardsRef.current?.querySelectorAll('.blog-card')
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60 },
          {
            opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 80%' },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="blog" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headRef} className="text-center mb-14">
          <span className="section-label">News Update</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#1a1a2e]">
            Latest News From Blog
          </h2>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {posts.map((post, i) => (
            <article key={i} className="blog-card card overflow-hidden group cursor-pointer">
              {/* Thumbnail */}
              <div
                className="relative h-52 overflow-hidden"
                style={{ background: post.gradient }}
              >
                {/* Decorative pattern inside card */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                {/* Category badge */}
                <div className="absolute bottom-3 left-3">
                  <span
                    className="px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider text-white"
                    style={{ background: post.accent + 'cc' }}
                  >
                    {post.category.split('·')[0].trim()}
                  </span>
                </div>
                {/* Arrow on hover */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/0 group-hover:bg-white/20 flex items-center justify-center transition-all duration-300">
                  <ArrowRight size={14} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-[0.67rem] font-semibold text-slate-400 uppercase tracking-wider mb-2">{post.category}</p>
                <h3 className="text-base font-bold text-[#1a1a2e] leading-snug mb-3 group-hover:text-[#F97316] transition-colors duration-200">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium">{post.date}</p>
              </div>
            </article>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <button className="btn-ghost px-8 py-3.5 text-sm inline-flex items-center gap-2">
            View All Posts
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  )
}
