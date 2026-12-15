'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Scroll progress bar
    const updateBar = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? scrollTop / docHeight : 0
      if (barRef.current) {
        barRef.current.style.width = `${progress * 100}%`
      }
    }
    window.addEventListener('scroll', updateBar, { passive: true })

    // Custom cursor (desktop only)
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    if (!isMobile) {
      let mouseX = 0, mouseY = 0
      let ringX = 0, ringY = 0

      const onMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX
        mouseY = e.clientY
        gsap.set(cursorRef.current, { x: mouseX - 6, y: mouseY - 6 })
      }

      let raf: number
      const animateRing = () => {
        ringX += (mouseX - ringX - 18) * 0.12
        ringY += (mouseY - ringY - 18) * 0.12
        gsap.set(ringRef.current, { x: ringX, y: ringY })
        raf = requestAnimationFrame(animateRing)
      }
      animateRing()

      const onEnter = () => gsap.to(cursorRef.current, { scale: 2.5, duration: 0.3 })
      const onLeave = () => gsap.to(cursorRef.current, { scale: 1, duration: 0.3 })

      document.addEventListener('mousemove', onMouseMove)
      document.querySelectorAll('a, button, [role="button"]').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })

      return () => {
        window.removeEventListener('scroll', updateBar)
        document.removeEventListener('mousemove', onMouseMove)
        cancelAnimationFrame(raf)
      }
    }

    return () => window.removeEventListener('scroll', updateBar)
  }, [])

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[9999] bg-transparent">
        <div
          ref={barRef}
          className="h-full transition-none"
          style={{ background: 'linear-gradient(90deg, #38B2EA, #2979D1, #7D3EC1, #DB519A)', width: '0%' }}
        />
      </div>

      {/* Custom cursor */}
      <div
        ref={cursorRef}
        id="custom-cursor"
        className="hidden md:block fixed w-3 h-3 rounded-full bg-[#7D3EC1] pointer-events-none z-[10000] mix-blend-multiply"
        style={{ transform: 'translate(-100vw, -100vh)' }}
      />
      <div
        ref={ringRef}
        id="cursor-ring"
        className="hidden md:block fixed w-9 h-9 rounded-full border border-[#2979D1]/40 pointer-events-none z-[9999]"
        style={{ transform: 'translate(-100vw, -100vh)' }}
      />
    </>
  )
}
