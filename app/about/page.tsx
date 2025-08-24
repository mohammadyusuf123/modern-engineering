import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Truck, Users, Award, Heart, Shield, Clock, Star, ArrowRight, Factory, Wrench, CheckCircle } from "lucide-react"
import { ModernNavbar } from "@/components/modern-navbar"

export default function AboutPage() {
  const milestones = [
    {
      year: "1990",
      title: "Company Founded",
      description: "Established by Late Al-Haj Mominul Haque with a vision for quality",
    },
    {
      year: "1995",
      title: "First Major Contract",
      description: "Secured partnership with leading transport companies",
    },
    { year: "2000", title: "Expansion Phase", description: "Doubled production capacity and workforce" },
    { year: "2009", title: "Modern Facility", description: "Established 14,500 sqft state-of-the-art factory" },
    { year: "2015", title: "Technology Upgrade", description: "Introduced advanced welding and painting systems" },
    { year: "2024", title: "Market Leadership", description: "Celebrating 30+ years as industry leader" },
  ]

  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Quality First",
      description: "We never compromise on quality. Every product meets our stringent standards before delivery.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Customer Focus",
      description: "Our customers are at the heart of everything we do. Their success is our success.",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Reliability",
      description: "30+ years of consistent delivery and service excellence speaks for our reliability.",
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Innovation",
      description: "Continuously improving our processes and products to stay ahead of industry trends.",
    },
  ]

  const team = [
    {
      name: "Md. Rahman Ahmed",
      position: "Managing Director",
      experience: "25+ Years",
      specialty: "Business Strategy & Operations",
    },
    {
      name: "Eng. Karim Hassan",
      position: "Chief Engineer",
      experience: "20+ Years",
      specialty: "Product Design & Development",
    },
    {
      name: "Fatima Begum",
      position: "Quality Manager",
      experience: "15+ Years",
      specialty: "Quality Assurance & Control",
    },
    {
      name: "Md. Salim Khan",
      position: "Production Head",
      experience: "18+ Years",
      specialty: "Manufacturing & Operations",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h1 className="font-playfair font-bold text-4xl md:text-6xl text-foreground mb-6">
              About Modern Engineering
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Three decades of excellence in truck body manufacturing, built on a foundation of quality, innovation, and
              unwavering commitment to our customers.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                Est. 1990
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                50+ Employees
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Factory className="w-4 h-4 mr-2" />
                14,500 sqft Facility
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Award className="w-4 h-4 mr-2" />
                5000+ Satisfied Customers
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="gsap-slide-left">
                <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-6">Our Story</h2>
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    Modern Engineering was born from a simple yet powerful vision: to provide the best quality covered
                    van and truck bodies at competitive prices with the highest level of honesty and integrity. Founded
                    in 1990 by Late Al-Haj Mominul Haque, our company has grown from a small workshop to become one of
                    Bangladesh's most trusted names in commercial vehicle body manufacturing.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    What started as a one-man operation has evolved into a comprehensive manufacturing facility
                    employing over 50 skilled professionals. Our journey has been marked by continuous growth,
                    technological advancement, and an unwavering commitment to quality that has earned us the trust of
                    thousands of customers across Bangladesh.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Today, we stand proud as market leaders, celebrating over three decades of excellence. Our 14,500
                    square feet facility houses state-of-the-art equipment and serves as the foundation for our
                    continued innovation and growth in the industry.
                  </p>
                </div>
              </div>
              <div className="gsap-slide-right">
                <Card className="p-8 bg-gradient-to-br from-primary/5 to-muted/30">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Truck className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="font-playfair font-bold text-2xl mb-2">Our Mission</h3>
                  </div>
                  <p className="text-center text-muted-foreground mb-6">
                    To be the leading manufacturer of commercial vehicle bodies in Bangladesh, delivering exceptional
                    quality, innovative solutions, and unmatched customer service.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">30+</div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">5000+</div>
                      <div className="text-sm text-muted-foreground">Happy Customers</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Our Journey</h2>
              <p className="text-muted-foreground">Key milestones that shaped Modern Engineering</p>
            </div>

            <div className="relative gsap-stagger">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20"></div>

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-8 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center space-x-3 mb-3">
                        <Badge variant="outline" className="font-bold">
                          {milestone.year}
                        </Badge>
                      </div>
                      <h3 className="font-playfair font-bold text-lg mb-2">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </Card>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Our Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do and define who we are as a company
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 gsap-stagger">
              {values.map((value, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-all hover:scale-105">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    {value.icon}
                  </div>
                  <h3 className="font-playfair font-bold text-xl mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Leadership Team</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Meet the experienced professionals who lead Modern Engineering towards continued excellence
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 gsap-stagger">
              {team.map((member, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-all">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-playfair font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mb-2">{member.position}</p>
                  <Badge variant="outline" className="text-xs mb-3">
                    {member.experience}
                  </Badge>
                  <p className="text-xs text-muted-foreground">{member.specialty}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Our Capabilities</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive manufacturing and service capabilities under one roof
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="gsap-slide-left">
                <h3 className="font-playfair font-bold text-2xl mb-6">Manufacturing Excellence</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Advanced Welding Technology</h4>
                      <p className="text-sm text-muted-foreground">
                        State-of-the-art welding equipment ensuring strong, durable joints
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Professional Paint Systems</h4>
                      <p className="text-sm text-muted-foreground">
                        Multi-stage painting process with premium quality finishes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Quality Control</h4>
                      <p className="text-sm text-muted-foreground">Rigorous inspection at every stage of production</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Custom Design</h4>
                      <p className="text-sm text-muted-foreground">
                        Tailored solutions for unique business requirements
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="gsap-slide-right">
                <h3 className="font-playfair font-bold text-2xl mb-6">Service Excellence</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Wrench className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Complete Engineering Services</h4>
                      <p className="text-sm text-muted-foreground">From design to installation, we handle everything</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Wrench className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Modification & Repair</h4>
                      <p className="text-sm text-muted-foreground">Expert modification and accident repair services</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Wrench className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Vehicle Storage</h4>
                      <p className="text-sm text-muted-foreground">Secure storage facilities for customer vehicles</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Wrench className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">After-Sales Support</h4>
                      <p className="text-sm text-muted-foreground">Ongoing maintenance and support services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
              Ready to Work With Us?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Modern Engineering for their commercial vehicle needs.
              Let's discuss how we can help your business grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                Get a Quote
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Visit Our Facility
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
                  <a href="/products" className="block text-muted-foreground hover:text-primary transition-colors">
                    Products
                  </a>
                  <a href="/services" className="block text-muted-foreground hover:text-primary transition-colors">
                    Services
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
