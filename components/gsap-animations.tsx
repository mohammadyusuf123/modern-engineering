"use client"

import type React from "react"

import { useEffect, useRef } from "react"

export function useGSAPAnimations() {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current || typeof window === "undefined" || !window.gsap) return

    const gsap = window.gsap
    const ScrollTrigger = window.ScrollTrigger

    if (!ScrollTrigger) return

    gsap.registerPlugin(ScrollTrigger)
    initialized.current = true

    gsap.utils.toArray(".gsap-fade-in").forEach((element: any) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    gsap.utils.toArray(".gsap-slide-left").forEach((element: any) => {
      gsap.fromTo(
        element,
        { opacity: 0, x: -120 },
        {
          opacity: 1,
          x: 0,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    gsap.utils.toArray(".gsap-slide-right").forEach((element: any) => {
      gsap.fromTo(
        element,
        { opacity: 0, x: 120 },
        {
          opacity: 1,
          x: 0,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    gsap.utils.toArray(".gsap-slide-up").forEach((element: any) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    gsap.utils.toArray(".gsap-scale").forEach((element: any) => {
      gsap.fromTo(
        element,
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    gsap.utils.toArray(".gsap-stagger").forEach((container: any) => {
      const children = container.children
      gsap.fromTo(
        children,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    gsap.utils.toArray(".gsap-counter").forEach((element: any) => {
      const target = Number.parseInt(element.getAttribute("data-target") || "0")
      const obj = { value: 0 }

      gsap.to(obj, {
        value: target,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          element.textContent = Math.round(obj.value).toLocaleString()
        },
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      })
    })

    gsap.utils.toArray(".gsap-parallax").forEach((element: any) => {
      const speed = element.getAttribute("data-speed") || -0.5
      gsap.to(element, {
        yPercent: Number.parseFloat(speed) * 100,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      })
    })

    gsap.utils.toArray(".gsap-rotate").forEach((element: any) => {
      gsap.fromTo(
        element,
        { opacity: 0, rotation: -15 },
        {
          opacity: 1,
          rotation: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    gsap.utils.toArray(".gsap-text-reveal").forEach((element: any) => {
      const text = element.textContent
      const words = text.split(" ")
      element.innerHTML = words
        .map(
          (word: string) =>
            `<span style="display: inline-block; overflow: hidden;">
            <span style="display: inline-block; opacity: 0; transform: translateY(100%);">${word}</span>
          </span>`,
        )
        .join(" ")

      const wordSpans = element.querySelectorAll("span span")
      gsap.to(wordSpans, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })
    })

    gsap.utils.toArray(".gsap-magnetic").forEach((element: any) => {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = element.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2

        gsap.to(element, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: "power2.out",
        })
      }

      const handleMouseLeave = () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        })
      }

      element.addEventListener("mousemove", handleMouseMove)
      element.addEventListener("mouseleave", handleMouseLeave)
    })

    gsap.utils.toArray(".gsap-loading").forEach((element: any) => {
      gsap.fromTo(
        element,
        { opacity: 0, scale: 0.8, rotation: -5 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1.5,
          ease: "elastic.out(1, 0.5)",
          delay: 0.2,
        },
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])
}

export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useGSAPAnimations()
  return <>{children}</>
}
