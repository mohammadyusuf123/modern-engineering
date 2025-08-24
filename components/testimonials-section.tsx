"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  company: string
  role: string
  content: string
  rating: number
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ahmed Rahman",
    company: "Rahman Transport Ltd.",
    role: "Fleet Manager",
    content:
      "Modern Engineering has been our trusted partner for over 15 years. Their quality and reliability are unmatched in Bangladesh. Every truck body they've built for us has exceeded expectations.",
    rating: 5,
    avatar: "/placeholder.svg?height=60&width=60&text=AR",
  },
  {
    id: 2,
    name: "Fatima Khatun",
    company: "Dhaka Logistics",
    role: "Operations Director",
    content:
      "The custom solutions they provided for our specialized cargo needs were perfect. Professional service, on-time delivery, and excellent after-sales support. Highly recommended!",
    rating: 5,
    avatar: "/placeholder.svg?height=60&width=60&text=FK",
  },
  {
    id: 3,
    name: "Mohammad Ali",
    company: "Ali Brothers Trading",
    role: "Owner",
    content:
      "Best investment we made for our business. The corrugated bodies are incredibly durable and have served us well for years. Modern Engineering truly delivers on their promises.",
    rating: 5,
    avatar: "/placeholder.svg?height=60&width=60&text=MA",
  },
]

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trusted by businesses across Bangladesh for quality and reliability
            </p>
          </div>

          <div className="relative">
            <Card className="p-8 md:p-12">
              <CardContent className="p-0">
                <div className="flex justify-center mb-6">
                  <Quote className="h-12 w-12 text-primary/30" />
                </div>

                <div className="text-center mb-8">
                  <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                    "{testimonials[currentTestimonial].content}"
                  </p>

                  <div className="flex justify-center mb-4">{renderStars(testimonials[currentTestimonial].rating)}</div>
                </div>

                <div className="flex items-center justify-center space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={testimonials[currentTestimonial].avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonials[currentTestimonial].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <h4 className="font-semibold text-foreground">{testimonials[currentTestimonial].name}</h4>
                    <p className="text-sm text-primary font-medium">{testimonials[currentTestimonial].role}</p>
                    <p className="text-sm text-muted-foreground">{testimonials[currentTestimonial].company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
