"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

interface SlideData {
  id: number
  title: string
  subtitle: string
  description: string
  badge: string
  image: string
  cta: string
}

const slides: SlideData[] = [
  {
    id: 1,
    title: "Bangladesh's Leading Truck Body Manufacturer",
    subtitle: "30+ Years of Excellence",
    description:
      "Premium quality covered van and truck bodies with unmatched durability, competitive pricing, and guaranteed customer satisfaction since 1990.",
    badge: "Celebrating 30+ Years of Excellence",
    image: "/truck.jpg",
    cta: "Explore Our Products",
  },
  {
    id: 2,
    title: "Custom Manufacturing Solutions",
    subtitle: "Tailored to Your Needs",
    description:
      "From corrugated bodies to custom-made solutions, we create the perfect truck body for your specific business requirements with our 14,500 sqft facility.",
    badge: "Custom Solutions Available",
    image: "/airline.jpg",
    cta: "Get Custom Quote",
  },
  {
    id: 3,
    title: "Quality Guaranteed Workmanship",
    subtitle: "Premium Grade Materials",
    description:
      "100% customer satisfaction with the best workmanship in the country. On-time delivery and quality guaranteed for every project we undertake.",
    badge: "Quality Guaranteed",
    image: "/container.jpg",
    cta: "Learn More",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setIsLoaded(true)

    // Initialize GSAP animations
    if (typeof window !== "undefined" && window.gsap) {
      const gsap = window.gsap

      // Initial animation for the first slide
      gsap.fromTo(".hero-content", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })

      gsap.fromTo(
        ".hero-image",
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
      )
    }
  }, [])

  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, 5000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    if (index === currentSlide) return

    setCurrentSlide(index)

    // GSAP slide transition animation
    if (typeof window !== "undefined" && window.gsap) {
      const gsap = window.gsap

      gsap.fromTo(
        ".hero-content",
        { opacity: 0, x: index > currentSlide ? 50 : -50 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
      )

      gsap.fromTo(
        ".hero-image",
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
      )
    }
  }

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % slides.length)
  }

  const prevSlide = () => {
    goToSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1)
  }

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying)
  }

  if (!isLoaded) {
    return <div className="h-screen bg-gradient-to-br from-card to-background" />
  }

  const currentSlideData = slides[currentSlide]

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-card to-background">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="hero-image absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
          style={{
            backgroundImage: `url(${currentSlideData.image})`,
            filter: "brightness(0.4)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <div className="hero-content">
              <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 text-sm">
                {currentSlideData.badge}
              </Badge>

              <h1 className="font-playfair font-bold text-4xl md:text-6xl lg:text-7xl text-foreground mb-4 leading-tight">
                {currentSlideData.title}
              </h1>

              <h2 className="text-xl md:text-2xl text-primary font-semibold mb-6">{currentSlideData.subtitle}</h2>

              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                {currentSlideData.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                  {currentSlideData.cta}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-foreground/20 hover:bg-foreground/5 bg-transparent"
                >
                  Get Quote Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4 bg-background/10 backdrop-blur-md rounded-full px-6 py-3 border border-foreground/10">
          {/* Slide Indicators */}
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-primary w-8" : "bg-foreground/30 hover:bg-foreground/50"
                }`}
              />
            ))}
          </div>

          {/* Divider */}
          <div className="w-px h-4 bg-foreground/20" />

          {/* Navigation Buttons */}
          <button onClick={prevSlide} className="p-1 text-foreground/70 hover:text-primary transition-colors">
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button onClick={nextSlide} className="p-1 text-foreground/70 hover:text-primary transition-colors">
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Divider */}
          <div className="w-px h-4 bg-foreground/20" />

          {/* Auto-play Toggle */}
          <button onClick={toggleAutoPlay} className="p-1 text-foreground/70 hover:text-primary transition-colors">
            {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="h-1 bg-foreground/10">
          <div
            className="h-full bg-primary transition-all duration-300 ease-linear"
            style={{
              width: `${((currentSlide + 1) / slides.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Side Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-background/10 backdrop-blur-md rounded-full border border-foreground/10 text-foreground/70 hover:text-primary hover:bg-background/20 transition-all duration-300"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-background/10 backdrop-blur-md rounded-full border border-foreground/10 text-foreground/70 hover:text-primary hover:bg-background/20 transition-all duration-300"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </section>
  )
}
