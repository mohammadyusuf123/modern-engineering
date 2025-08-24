"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Wrench,
  Palette,
  Shield,
  Clock,
  CheckCircle,
  Star,
  ArrowRight,
  Settings,
  Truck,
  Award,
  Phone,
  Calendar,
  MapPin,
  Zap,
} from "lucide-react"
import { ModernNavbar } from "@/components/modern-navbar"

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState("manufacturing")

  const services = [
    {
      id: "manufacturing",
      title: "Manufacturing Services",
      subtitle: "Complete Body Manufacturing",
      icon: <Settings className="h-8 w-8" />,
      description: "End-to-end manufacturing services from design to delivery",
      features: [
        "Custom design and engineering",
        "Premium material selection",
        "Advanced welding techniques",
        "Quality control at every stage",
        "Professional finishing",
        "Delivery and installation",
      ],
      process: [
        { step: "Consultation", description: "Understanding your requirements", progress: 100 },
        { step: "Design", description: "Creating detailed blueprints", progress: 100 },
        { step: "Manufacturing", description: "Building your truck body", progress: 75 },
        { step: "Quality Check", description: "Rigorous inspection process", progress: 50 },
        { step: "Delivery", description: "Installation and handover", progress: 25 },
      ],
      pricing: "৳50,000 - ৳200,000",
      duration: "7-21 working days",
    },
    {
      id: "modification",
      title: "Modification Services",
      subtitle: "Upgrade & Customize",
      icon: <Wrench className="h-8 w-8" />,
      description: "Professional modification and upgrade services for existing truck bodies",
      features: [
        "Height and length adjustments",
        "Additional compartments",
        "Door modifications",
        "Interior upgrades",
        "Electrical installations",
        "Branding and signage",
      ],
      process: [
        { step: "Assessment", description: "Evaluating current condition", progress: 100 },
        { step: "Planning", description: "Modification blueprint", progress: 80 },
        { step: "Execution", description: "Implementing changes", progress: 60 },
        { step: "Testing", description: "Functionality verification", progress: 40 },
        { step: "Completion", description: "Final inspection", progress: 20 },
      ],
      pricing: "৳15,000 - ৳75,000",
      duration: "3-10 working days",
    },
    {
      id: "repair",
      title: "Repair Services",
      subtitle: "Accident & Maintenance",
      icon: <Shield className="h-8 w-8" />,
      description: "Expert repair services for accident damage and general maintenance",
      features: [
        "Accident damage repair",
        "Structural reinforcement",
        "Panel replacement",
        "Welding and fabrication",
        "Rust treatment",
        "Insurance claim support",
      ],
      process: [
        { step: "Damage Assessment", description: "Detailed inspection report", progress: 100 },
        { step: "Cost Estimation", description: "Transparent pricing", progress: 90 },
        { step: "Repair Work", description: "Professional restoration", progress: 70 },
        { step: "Quality Assurance", description: "Safety verification", progress: 30 },
        { step: "Handover", description: "Customer satisfaction", progress: 10 },
      ],
      pricing: "৳5,000 - ৳50,000",
      duration: "2-7 working days",
    },
    {
      id: "painting",
      title: "Painting Services",
      subtitle: "Professional Finishing",
      icon: <Palette className="h-8 w-8" />,
      description: "High-quality painting and finishing services with automotive-grade materials",
      features: [
        "Surface preparation",
        "Primer application",
        "Multi-coat painting",
        "Color matching",
        "Protective coating",
        "Custom graphics",
      ],
      process: [
        { step: "Surface Prep", description: "Cleaning and sanding", progress: 100 },
        { step: "Priming", description: "Base coat application", progress: 85 },
        { step: "Painting", description: "Color coat application", progress: 65 },
        { step: "Finishing", description: "Clear coat and polish", progress: 45 },
        { step: "Curing", description: "Final drying process", progress: 25 },
      ],
      pricing: "৳8,000 - ৳25,000",
      duration: "3-5 working days",
    },
  ]

  const maintenancePackages = [
    {
      name: "Basic Care",
      price: "৳2,500",
      duration: "Every 6 months",
      features: [
        "Visual inspection",
        "Basic cleaning",
        "Lubrication of hinges",
        "Minor adjustments",
        "Condition report",
      ],
      popular: false,
    },
    {
      name: "Complete Care",
      price: "৳5,000",
      duration: "Every 6 months",
      features: [
        "Comprehensive inspection",
        "Deep cleaning service",
        "All lubrication points",
        "Minor repairs included",
        "Paint touch-ups",
        "Detailed report",
      ],
      popular: true,
    },
    {
      name: "Premium Care",
      price: "৳8,500",
      duration: "Every 6 months",
      features: [
        "Full diagnostic check",
        "Professional detailing",
        "Preventive maintenance",
        "Priority repair service",
        "Warranty extension",
        "24/7 support hotline",
      ],
      popular: false,
    },
  ]

  const specialtyServices = [
    {
      title: "Emergency Repair",
      description: "24/7 emergency repair services for urgent breakdowns",
      icon: <Zap className="h-6 w-6" />,
      availability: "24/7 Available",
      response: "2-4 hours",
    },
    {
      title: "Fleet Management",
      description: "Comprehensive maintenance programs for commercial fleets",
      icon: <Truck className="h-6 w-6" />,
      availability: "Contract Based",
      response: "Scheduled",
    },
    {
      title: "Insurance Claims",
      description: "Complete support for insurance claim processing and documentation",
      icon: <Shield className="h-6 w-6" />,
      availability: "Business Hours",
      response: "Same Day",
    },
    {
      title: "Mobile Service",
      description: "On-site service at your location for minor repairs and maintenance",
      icon: <MapPin className="h-6 w-6" />,
      availability: "Mon-Sat",
      response: "Next Day",
    },
  ]

  const currentService = services.find((service) => service.id === selectedService)

  return (
    <div className="min-h-screen bg-background">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h1 className="font-playfair font-bold text-4xl md:text-6xl text-foreground mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Comprehensive truck body services from manufacturing to maintenance, backed by 30+ years of expertise and
              commitment to excellence.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Settings className="w-4 h-4 mr-2" />
                Full Service Solutions
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                24/7 Emergency Support
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Award className="w-4 h-4 mr-2" />
                Certified Technicians
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Service Categories</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose from our comprehensive range of professional services
              </p>
            </div>

            <div className="grid lg:grid-cols-4 gap-6 mb-12 gsap-stagger">
              {services.map((service) => (
                <Card
                  key={service.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedService === service.id ? "ring-2 ring-primary shadow-lg" : ""
                  }`}
                  onClick={() => setSelectedService(service.id)}
                >
                  <CardHeader className="text-center">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                        selectedService === service.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {service.icon}
                    </div>
                    <CardTitle className="font-playfair text-lg">{service.title}</CardTitle>
                    <CardDescription className="text-sm">{service.subtitle}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* Selected Service Details */}
            {currentService && (
              <Card className="gsap-fade-in">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-playfair text-2xl">{currentService.title}</CardTitle>
                      <CardDescription className="text-lg mt-2">{currentService.description}</CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="mb-2">
                        {currentService.pricing}
                      </Badge>
                      <p className="text-sm text-muted-foreground">{currentService.duration}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <Tabs defaultValue="features" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="features">Features</TabsTrigger>
                      <TabsTrigger value="process">Process</TabsTrigger>
                    </TabsList>

                    <TabsContent value="features" className="mt-6">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {currentService.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="process" className="mt-6">
                      <div className="space-y-4">
                        {currentService.process.map((step, index) => (
                          <div key={index} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                            <div className="flex-shrink-0">
                              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                                {index + 1}
                              </div>
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{step.step}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                              <Progress value={step.progress} className="h-2" />
                            </div>
                            <div className="text-sm font-medium text-primary">{step.progress}%</div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex gap-4 mt-6">
                    <Button className="group">
                      Request Service
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="outline">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Maintenance Packages */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Maintenance Packages
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Keep your truck bodies in perfect condition with our comprehensive maintenance programs
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 gsap-stagger">
              {maintenancePackages.map((pkg, index) => (
                <Card
                  key={index}
                  className={`relative ${
                    pkg.popular ? "border-primary shadow-lg scale-105" : ""
                  } hover:shadow-xl transition-all`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center">
                    <CardTitle className="font-playfair text-2xl">{pkg.name}</CardTitle>
                    <div className="text-3xl font-bold text-primary">{pkg.price}</div>
                    <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {pkg.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full" variant={pkg.popular ? "default" : "outline"}>
                      Choose Package
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialty Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Specialty Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Additional specialized services to meet your unique requirements
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger">
              {specialtyServices.map((service, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-all hover:scale-105">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    {service.icon}
                  </div>
                  <h3 className="font-playfair font-bold text-lg mb-3">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Availability:</span>
                      <Badge variant="outline" className="text-xs">
                        {service.availability}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Response:</span>
                      <span className="font-medium">{service.response}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">How We Work</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our streamlined process ensures quality service delivery every time
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 gsap-stagger">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="font-playfair font-bold text-lg mb-2">Contact Us</h3>
                <p className="text-sm text-muted-foreground">Call or visit us to discuss your requirements</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="font-playfair font-bold text-lg mb-2">Assessment</h3>
                <p className="text-sm text-muted-foreground">Our experts evaluate and provide detailed quotation</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="font-playfair font-bold text-lg mb-2">Service Delivery</h3>
                <p className="text-sm text-muted-foreground">Professional execution with regular progress updates</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  4
                </div>
                <h3 className="font-playfair font-bold text-lg mb-2">Quality Check</h3>
                <p className="text-sm text-muted-foreground">Final inspection and customer satisfaction guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Need Our Services?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact our service team today to discuss your requirements and schedule an appointment. We're here to
              help keep your vehicles running smoothly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Service
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                <Phone className="mr-2 h-4 w-4" />
                Call Emergency Line
              </Button>
            </div>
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
                  <a href="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                    Contact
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
