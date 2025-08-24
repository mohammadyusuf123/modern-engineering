"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Users,
  Shield,
  Truck,
  Calendar,
  Navigation,
  Building,
} from "lucide-react"
import { ModernNavbar } from "@/components/modern-navbar"
import { ContactForm } from "@/components/contact-form"

export default function ContactPage() {
  const [selectedOffice, setSelectedOffice] = useState("main")

  const contactMethods = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Call Us",
      description: "Speak directly with our experts",
      primary: "+880 1XXX-XXXXXX",
      secondary: "+880 2XXX-XXXXX",
      availability: "24/7 Emergency Line",
      action: "Call Now",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Us",
      description: "Send us your detailed requirements",
      primary: "info@modernengineering.com.bd",
      secondary: "sales@modernengineering.com.bd",
      availability: "Response within 4 hours",
      action: "Send Email",
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "WhatsApp",
      description: "Quick chat for instant support",
      primary: "+880 1XXX-XXXXXX",
      secondary: "Available in Bengali & English",
      availability: "9 AM - 9 PM Daily",
      action: "Chat Now",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Visit Us",
      description: "See our facility and meet our team",
      primary: "14,500 sqft Factory",
      secondary: "Dhaka, Bangladesh",
      availability: "Sat-Thu: 9 AM - 6 PM",
      action: "Get Directions",
    },
  ]

  const offices = [
    {
      id: "main",
      name: "Main Factory & Office",
      type: "Headquarters",
      address: "Modern Engineering Factory\nIndustrial Area, Dhaka\nBangladesh - 1000",
      phone: "+880 1XXX-XXXXXX",
      email: "info@modernengineering.com.bd",
      hours: {
        weekdays: "Saturday - Thursday: 9:00 AM - 6:00 PM",
        weekend: "Friday: Closed",
      },
      services: ["Manufacturing", "Sales", "Service", "Parts"],
      manager: "Md. Rahman Ahmed",
      coordinates: "23.8103° N, 90.4125° E",
    },
    {
      id: "service",
      name: "Service Center",
      type: "Service Hub",
      address: "Service Center Building\nCommercial Area, Dhaka\nBangladesh - 1200",
      phone: "+880 1XXX-XXXXXY",
      email: "service@modernengineering.com.bd",
      hours: {
        weekdays: "Saturday - Thursday: 8:00 AM - 7:00 PM",
        weekend: "Friday: Emergency Only",
      },
      services: ["Repairs", "Maintenance", "Parts", "Emergency"],
      manager: "Eng. Karim Hassan",
      coordinates: "23.7808° N, 90.4192° E",
    },
    {
      id: "showroom",
      name: "Display Showroom",
      type: "Sales Center",
      address: "Modern Engineering Showroom\nMain Road, Dhaka\nBangladesh - 1100",
      phone: "+880 1XXX-XXXXXZ",
      email: "sales@modernengineering.com.bd",
      hours: {
        weekdays: "Saturday - Thursday: 10:00 AM - 8:00 PM",
        weekend: "Friday: 2:00 PM - 6:00 PM",
      },
      services: ["Sales", "Consultation", "Display Models"],
      manager: "Ms. Fatima Begum",
      coordinates: "23.7956° N, 90.4078° E",
    },
  ]

  const faqs = [
    {
      question: "What is your typical delivery time?",
      answer:
        "Standard truck bodies take 7-10 working days, while custom designs may require 14-21 days depending on complexity.",
    },
    {
      question: "Do you provide installation services?",
      answer:
        "Yes, all our products include professional installation by our certified technicians at no additional cost.",
    },
    {
      question: "What warranty do you offer?",
      answer:
        "We provide a comprehensive 3-year warranty on workmanship and materials, with extended warranty options available.",
    },
    {
      question: "Can you customize existing truck bodies?",
      answer:
        "We offer modification services including height adjustments, additional doors, interior upgrades, and more.",
    },
    {
      question: "Do you offer financing options?",
      answer:
        "Yes, we have flexible payment plans including 0% interest for 6 months and installment options up to 24 months.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We serve all of Bangladesh with our main facility in Dhaka and mobile service teams for on-site support.",
    },
  ]

  const currentOffice = offices.find((office) => office.id === selectedOffice)

  return (
    <div className="min-h-screen bg-background">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h1 className="font-playfair font-bold text-4xl md:text-6xl text-foreground mb-6">Get In Touch</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Ready to discuss your truck body needs? Our expert team is here to help you find the perfect solution for
              your business requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Phone className="w-4 h-4 mr-2" />
                24/7 Emergency Support
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                4-Hour Response Time
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                Expert Consultation
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Multiple Ways to Reach Us
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose the communication method that works best for you
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger">
              {contactMethods.map((method, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-all hover:scale-105">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    {method.icon}
                  </div>
                  <h3 className="font-playfair font-bold text-lg mb-2">{method.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{method.description}</p>
                  <div className="space-y-2 mb-4">
                    <p className="font-medium text-sm">{method.primary}</p>
                    <p className="text-xs text-muted-foreground">{method.secondary}</p>
                    <Badge variant="outline" className="text-xs">
                      {method.availability}
                    </Badge>
                  </div>
                  <Button size="sm" className="w-full">
                    {method.action}
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Office Info */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="gsap-slide-left">
                <ContactForm />
              </div>

              {/* Office Information */}
              <div className="gsap-slide-right">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-playfair text-2xl">Our Locations</CardTitle>
                    <CardDescription>Visit us at any of our convenient locations</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <Tabs value={selectedOffice} onValueChange={setSelectedOffice}>
                      <TabsList className="grid w-full grid-cols-3 mb-6">
                        <TabsTrigger value="main" className="text-xs">
                          Factory
                        </TabsTrigger>
                        <TabsTrigger value="service" className="text-xs">
                          Service
                        </TabsTrigger>
                        <TabsTrigger value="showroom" className="text-xs">
                          Showroom
                        </TabsTrigger>
                      </TabsList>

                      {currentOffice && (
                        <div className="space-y-4">
                          <div className="flex items-start space-x-3">
                            <Building className="h-5 w-5 text-primary mt-1" />
                            <div>
                              <h4 className="font-semibold">{currentOffice.name}</h4>
                              <Badge variant="outline" className="text-xs mt-1">
                                {currentOffice.type}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <MapPin className="h-5 w-5 text-primary mt-1" />
                            <div>
                              <p className="text-sm whitespace-pre-line">{currentOffice.address}</p>
                              <p className="text-xs text-muted-foreground mt-1">{currentOffice.coordinates}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <Phone className="h-5 w-5 text-primary" />
                            <span className="text-sm">{currentOffice.phone}</span>
                          </div>

                          <div className="flex items-center space-x-3">
                            <Mail className="h-5 w-5 text-primary" />
                            <span className="text-sm">{currentOffice.email}</span>
                          </div>

                          <div className="flex items-start space-x-3">
                            <Clock className="h-5 w-5 text-primary mt-1" />
                            <div className="text-sm">
                              <p>{currentOffice.hours.weekdays}</p>
                              <p className="text-muted-foreground">{currentOffice.hours.weekend}</p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <Users className="h-5 w-5 text-primary mt-1" />
                            <div>
                              <p className="text-sm font-medium">Manager: {currentOffice.manager}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {currentOffice.services.map((service, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs">
                                    {service}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          <Button className="w-full mt-4">
                            <Navigation className="mr-2 h-4 w-4" />
                            Get Directions
                          </Button>
                        </div>
                      )}
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Quick answers to common questions about our products and services
              </p>
            </div>

            <div className="space-y-4 gsap-stagger">
              {faqs.map((faq, index) => (
                <Card key={index} className="hover:shadow-md transition-all">
                  <CardHeader>
                    <CardTitle className="font-playfair text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8 gsap-fade-in">
              <p className="text-muted-foreground mb-4">Still have questions?</p>
              <Button>
                <MessageSquare className="mr-2 h-4 w-4" />
                Ask Our Experts
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="text-center p-8 bg-card/80 backdrop-blur">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair font-bold text-2xl mb-4">24/7 Emergency Support</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Truck breakdown? Accident damage? Our emergency response team is available around the clock to get you
                back on the road quickly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Emergency Hotline
                </Button>
                <Button size="lg" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Service
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 gsap-stagger">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Truck className="h-6 w-6 text-primary" />
                  <span className="font-playfair font-bold text-lg">Modern Engineering</span>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  30+ years of excellence in truck body manufacturing. Your trusted partner for quality commercial
                  vehicle solutions.
                </p>
                <Badge variant="outline" className="text-xs">
                  Established 1990
                </Badge>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <div className="space-y-2 text-sm">
                  <a href="/" className="block text-muted-foreground hover:text-primary transition-colors">
                    Home
                  </a>
                  <a href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                    About Us
                  </a>
                  <a href="/products" className="block text-muted-foreground hover:text-primary transition-colors">
                    Products
                  </a>
                  <a href="/services" className="block text-muted-foreground hover:text-primary transition-colors">
                    Services
                  </a>
                  <a href="/pricing" className="block text-muted-foreground hover:text-primary transition-colors">
                    Pricing
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Our Commitment</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>✓ 100% Customer Satisfaction</div>
                  <div>✓ Premium Grade Materials</div>
                  <div>✓ On-Time Delivery</div>
                  <div>✓ Quality Guaranteed</div>
                </div>
              </div>
            </div>

            <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground gsap-fade-in">
              <p>&copy; 2024 Modern Engineering. All rights reserved. | Proudly serving Bangladesh since 1990</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
