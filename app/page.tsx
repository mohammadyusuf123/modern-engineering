import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Truck,
  Shield,
  Clock,
  Award,
  Phone,
  Mail,
  MapPin,
  Users,
  Factory,
  Wrench,
  Star,
  CheckCircle,
  ArrowRight,
} from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { ProductCard } from "@/components/product-card"
import { ModernNavbar } from "@/components/modern-navbar"
import { HeroSlider } from "@/components/hero-slider"
import { StatsSection } from "@/components/stats-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ProcessSection } from "@/components/process-section"
import { GallerySection } from "@/components/gallery-section"
import { InteractiveFeatures } from "@/components/interactive-features"
import { ComparisonSection } from "@/components/comparison-section"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { InnovativeSections } from "@/components/innovative-sections"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <ModernNavbar />

      {/* Hero Section */}
      <HeroSlider />

      {/* Stats Section */}
      <StatsSection />

    
      <InnovativeSections />

      {/* Interactive Features Section */}
      {console.log("[v0] Rendering InteractiveFeatures")}
      <InteractiveFeatures />

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Why Choose Modern Engineering?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover what makes us Bangladesh's leading truck body manufacturer
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Award,
                  title: "30+ Years Experience",
                  description: "Three decades of excellence in truck body manufacturing",
                  color: "text-amber-500",
                },
                {
                  icon: Shield,
                  title: "Quality Guaranteed",
                  description: "Premium materials and superior workmanship in every project",
                  color: "text-green-500",
                },
                {
                  icon: Factory,
                  title: "Own Manufacturing",
                  description: "14,500 sqft state-of-the-art facility with complete in-house services",
                  color: "text-blue-500",
                },
                {
                  icon: Users,
                  title: "Customer Focused",
                  description: "100% customer satisfaction with personalized solutions",
                  color: "text-purple-500",
                },
              ].map((item, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/20"
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <item.icon
                          className={`h-8 w-8 ${item.color} group-hover:scale-110 transition-transform duration-300`}
                        />
                      </div>
                    </div>
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Our Story</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Three decades of innovation, quality, and trust in truck body manufacturing
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-foreground mb-6 leading-relaxed">
                  Modern Engineering (ME) was established in 1990 by Late Al-Haj Mominul Haque with a vision to provide
                  the best quality Covered Van and Truck Body at competitive prices with the highest level of honesty.
                  Alhamdulillah! We are celebrating over 30 years as one of the market leaders in Bangladesh's covered
                  van manufacturing industry.
                </p>
                <p className="text-foreground mb-6 leading-relaxed">
                  With our 14,500 sqft factory facility established in 2009, we offer complete engineering,
                  modification, painting, and vehicle storage services. Our highly trained workforce ensures quality and
                  guaranteed workmanship.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">30+ Years Experience</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Quality Guaranteed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Market Leader</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Truck className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Own Facility</span>
                  </div>
                </div>
              </div>
              <div className="bg-card p-8 rounded-lg border">
                <h3 className="font-playfair font-bold text-xl mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">100% customer satisfaction with premium grade materials</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Best workmanship in the country with on-time delivery</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Own manufacturing facility with complete in-house services</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Best return on investment for your vehicle</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Expertise Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Industry Expertise</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Serving diverse industries with specialized truck body solutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Logistics & Transportation",
                  description: "Custom bodies for freight, courier, and delivery services",
                  features: ["Corrugated bodies", "Plain bodies", "Insulated compartments"],
                  image: "/placeholder-j7j2b.png",
                },
                {
                  title: "Food & Beverage",
                  description: "Specialized bodies for food transportation and mobile vendors",
                  features: ["Food-grade materials", "Temperature control", "Easy cleaning"],
                  image: "/vibrant-food-truck.png",
                },
                {
                  title: "Construction & Heavy Industry",
                  description: "Robust truck bodies for construction materials and equipment",
                  features: ["Heavy-duty construction", "Reinforced frames", "Custom dimensions"],
                  image: "/construction-truck.png",
                },
                {
                  title: "Agriculture & Farming",
                  description: "Specialized bodies for agricultural products and livestock",
                  features: ["Ventilation systems", "Easy loading", "Weather protection"],
                  image: "/placeholder-f7hwk.png",
                },
                {
                  title: "Retail & Distribution",
                  description: "Professional bodies for retail chains and distributors",
                  features: ["Branding space", "Multiple compartments", "Security features"],
                  image: "/retail-delivery-truck.png",
                },
                {
                  title: "Emergency Services",
                  description: "Custom solutions for emergency and utility vehicles",
                  features: ["Emergency equipment", "Quick access", "Durable construction"],
                  image: "/emergency-service-truck.png",
                },
              ].map((industry, index) => (
                <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={industry.image || "/placeholder.svg"}
                      alt={industry.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{industry.description}</p>
                    <ul className="space-y-1">
                      {industry.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      {console.log("[v0] Rendering ProcessSection")}
      <div className="py-4">
        <ProcessSection />
      </div>

      {/* Products Section */}
      <section id="products" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Product Range</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions for all your commercial vehicle body needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <ProductCard
                  title="Corrugated Body"
                  description="Our most popular and best-selling body with unique design and exceptional durability."
                  features={[
                    "Very strong and durable corrugated side wall",
                    "Suitable for heavy industrial cargo",
                    "Standard design with multi-color paint options",
                    "Competitive pricing",
                  ]}
                  availability="Available on all Japanese 350kg-1 ton pickups and 1-7 ton chassis"
                />
              </div>

              <div>
                <ProductCard
                  title="Plain Body"
                  description="Perfect for branding and company signage with robust construction."
                  features={[
                    "Ideal for branding and company signage",
                    "Plain sheet on square box metal frame",
                    "Fabulous outlook with multi-color paint",
                    "Additional storage with bright interior",
                    "Single swing side door for quick access",
                  ]}
                  availability="Available on all Japanese pickups and 1-7 ton chassis"
                />
              </div>

              <div>
                <ProductCard
                  title="Truck Body"
                  description="Open truck bodies designed for heavy-duty cargo transportation."
                  features={[
                    "Very strong, durable and versatile",
                    "Accommodates oversized loads",
                    "Removable stake sides for accessibility",
                    "Durable under-body tool box",
                    "Multiple floor options available",
                  ]}
                  availability="1.5 to 7 tons on all chassis types"
                />
              </div>
            </div>

            <div className="mt-12 text-center">
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle className="font-playfair">Custom Made Body</CardTitle>
                  <CardDescription>
                    Need something specific? We create customized solutions for your unique business requirements.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>• Chicken & Eggs carrying bodies</div>
                    <div>• Food truck conversions</div>
                    <div>• Aluminum body construction</div>
                    <div>• Container installation</div>
                    <div>• Leaf spring fitting</div>
                    <div>• Custom length & chassis options</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Innovation Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Technology & Innovation
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Cutting-edge technology and innovative solutions for modern transportation needs
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-6">
                  {[
                    {
                      icon: Factory,
                      title: "Advanced Manufacturing",
                      description: "State-of-the-art equipment and precision engineering for superior quality",
                    },
                    {
                      icon: Shield,
                      title: "Quality Control",
                      description: "Rigorous testing and inspection at every stage of production",
                    },
                    {
                      icon: Wrench,
                      title: "Custom Engineering",
                      description: "Tailored solutions using CAD design and engineering expertise",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4 group">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Card className="p-8 bg-gradient-to-br from-primary/5 to-background border-2">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <Star className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="font-playfair font-bold text-2xl mb-4">Innovation Promise</h3>
                    <p className="text-muted-foreground mb-6">
                      We continuously invest in new technologies and processes to deliver the most advanced truck body
                      solutions in Bangladesh.
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">100%</div>
                        <div className="text-sm text-muted-foreground">Quality Assured</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">24/7</div>
                        <div className="text-sm text-muted-foreground">Support Available</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      {console.log("[v0] Rendering ComparisonSection")}
      <div className="py-4">
        <ComparisonSection />
      </div>

      {/* Gallery Section */}
      {console.log("[v0] Rendering GallerySection")}
      <div className="py-4">
        <GallerySection />
      </div>

      {/* Testimonials Section */}
      {console.log("[v0] Rendering TestimonialsSection")}
      <div className="py-4">
        <TestimonialsSection />
      </div>

      {/* Partnership & Support Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Partnership & Support
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Building lasting relationships through exceptional service and support
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center p-8 hover:shadow-lg transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-4">24/7 Emergency Support</h3>
                <p className="text-muted-foreground mb-6">
                  Round-the-clock assistance for urgent repairs and maintenance needs
                </p>
                <button className="inline-flex items-center px-4 py-2 border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-all duration-300">
                  Call Emergency Line
                  <ArrowRight className="h-4 w-4 ml-2" />
                </button>
              </Card>

              <Card className="text-center p-8 hover:shadow-lg transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-4">Warranty Protection</h3>
                <p className="text-muted-foreground mb-6">
                  Comprehensive warranty coverage on all our products and services
                </p>
                <button className="inline-flex items-center px-4 py-2 border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-all duration-300">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2" />
                </button>
              </Card>

              <Card className="text-center p-8 hover:shadow-lg transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-4">Dedicated Account Manager</h3>
                <p className="text-muted-foreground mb-6">
                  Personal support from experienced professionals who understand your business
                </p>
                <button className="inline-flex items-center px-4 py-2 border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-all duration-300">
                  Get Started
                  <ArrowRight className="h-4 w-4 ml-2" />
                </button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Fabrication & Repair Services
              </h2>
              <p className="text-muted-foreground mb-12">Comprehensive after-sales support and maintenance services</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Installing runner chassis",
                "Accident repair services",
                "Height and length adjustments",
                "Professional painting services",
                "General maintenance & inspection",
                "Nut-bolt replacement",
              ].map((service, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                    </div>
                    <span className="font-medium text-sm">{service}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Get In Touch</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Have questions or need a quote? We'd love to hear from you and discuss your requirements.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="font-playfair font-bold text-xl mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>+880 XXX-XXXXXXX</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>info@modernengineering.com.bd</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-1" />
                    <span>
                      14,500 sqft Factory
                      <br />
                      Dhaka, Bangladesh
                    </span>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-card rounded-lg border">
                  <h4 className="font-semibold mb-3">Business Hours</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Saturday - Thursday</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Friday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <EnhancedFooter />
    </div>
  )
}
