"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Truck, Users, Award, Factory } from "lucide-react"

interface StatItem {
  icon: React.ReactNode
  value: number
  suffix: string
  label: string
  description: string
}

const stats: StatItem[] = [
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    value: 5000,
    suffix: "+",
    label: "Vehicles Manufactured",
    description: "Quality truck bodies delivered",
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    value: 30,
    suffix: "+",
    label: "Years Experience",
    description: "Serving Bangladesh since 1990",
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    value: 100,
    suffix: "%",
    label: "Customer Satisfaction",
    description: "Guaranteed quality workmanship",
  },
  {
    icon: <Factory className="h-8 w-8 text-primary" />,
    value: 14500,
    suffix: " sqft",
    label: "Factory Facility",
    description: "Complete manufacturing setup",
  },
]

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedValues, setAnimatedValues] = useState(stats.map(() => 0))
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          animateCounters()
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  const animateCounters = () => {
    stats.forEach((stat, index) => {
      let current = 0
      const increment = stat.value / 60 // 60 frames for smooth animation
      const timer = setInterval(() => {
        current += increment
        if (current >= stat.value) {
          current = stat.value
          clearInterval(timer)
        }
        setAnimatedValues((prev) => {
          const newValues = [...prev]
          newValues[index] = Math.floor(current)
          return newValues
        })
      }, 16) // ~60fps
    })
  }

  return (
    <section ref={sectionRef} className="py-16 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Our Achievements</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Numbers that speak for our commitment to excellence and quality
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">{stat.icon}</div>
                </div>
                <div className="mb-2">
                  <span className="font-playfair font-bold text-3xl text-foreground">
                    {animatedValues[index].toLocaleString()}
                  </span>
                  <span className="font-playfair font-bold text-2xl text-primary">{stat.suffix}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{stat.label}</h3>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
