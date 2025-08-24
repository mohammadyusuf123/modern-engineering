"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Truck,
  Shield,
  Palette,
  Wrench,
  CheckCircle,
  Star,
  ArrowRight,
  Package,
  Zap,
  Award,
  Clock,
  Users,
} from "lucide-react"
import { ModernNavbar } from "@/components/modern-navbar"

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const products = [
    {
      id: "corrugated",
      category: "covered-van",
      title: "Corrugated Body",
      subtitle: "Most Popular Choice",
      price: "৳65,000 - ৳85,000",
      image: "/corrugated-truck-body.png",
      description: "Our flagship product with unique corrugated design offering exceptional durability and strength.",
      features: [
        "Very strong and durable corrugated side wall",
        "Suitable for heavy industrial cargo",
        "Standard design with multi-color paint options",
        "Competitive pricing with best ROI",
        "Weather-resistant construction",
        "Easy maintenance and repair",
      ],
      specifications: {
        "Available Chassis": "All Japanese 350kg-1 ton pickups and 1-7 ton chassis",
        Material: "Premium grade steel sheets",
        "Paint Options": "Multi-color automotive grade paint",
        Warranty: "3 years on workmanship",
        "Delivery Time": "7-10 working days",
      },
      popular: true,
    },
    {
      id: "plain",
      category: "covered-van",
      title: "Plain Body",
      subtitle: "Perfect for Branding",
      price: "৳70,000 - ৳90,000",
      image: "/placeholder-x9122.png",
      description: "Ideal for company branding with smooth surfaces and professional appearance.",
      features: [
        "Ideal for branding and company signage",
        "Plain sheet on square box metal frame",
        "Fabulous outlook with multi-color paint",
        "Additional storage with bright interior",
        "Single swing side door for quick access",
        "Customizable dimensions",
      ],
      specifications: {
        "Available Chassis": "All Japanese pickups and 1-7 ton chassis",
        Material: "High-quality plain steel sheets",
        Interior: "Bright, spacious interior design",
        "Door Options": "Single/double swing doors",
        Customization: "Full branding and signage support",
      },
      popular: false,
    },
    {
      id: "truck-body",
      category: "open-truck",
      title: "Open Truck Body",
      subtitle: "Heavy Duty Solution",
      price: "৳55,000 - ৳75,000",
      image: "/heavy-duty-open-truck-body.png",
      description: "Robust open truck bodies designed for heavy-duty cargo transportation.",
      features: [
        "Very strong, durable and versatile",
        "Accommodates oversized loads",
        "Removable stake sides for accessibility",
        "Durable under-body tool box",
        "Multiple floor options available",
        "Heavy-duty construction",
      ],
      specifications: {
        Capacity: "1.5 to 7 tons on all chassis types",
        "Floor Options": "Wood, steel, or composite",
        "Side Panels": "Removable stake sides",
        "Tool Storage": "Integrated under-body tool boxes",
        "Load Capacity": "Up to 7 tons depending on chassis",
      },
      popular: false,
    },
    {
      id: "aluminum",
      category: "specialty",
      title: "Aluminum Body",
      subtitle: "Lightweight & Durable",
      price: "৳95,000 - ৳120,000",
      image: "/placeholder-gta6w.png",
      description: "Premium aluminum construction for maximum payload and fuel efficiency.",
      features: [
        "Lightweight aluminum construction",
        "Corrosion-resistant material",
        "Maximum payload capacity",
        "Fuel-efficient design",
        "Modern aesthetic appeal",
        "Low maintenance requirements",
      ],
      specifications: {
        Material: "Marine-grade aluminum alloy",
        "Weight Reduction": "30-40% lighter than steel",
        "Corrosion Resistance": "Superior rust protection",
        Finish: "Anodized or powder-coated options",
        Applications: "Food transport, pharmaceuticals",
      },
      popular: false,
    },
    {
      id: "refrigerated",
      category: "specialty",
      title: "Refrigerated Body",
      subtitle: "Temperature Controlled",
      price: "৳150,000 - ৳200,000",
      image: "/placeholder-ozv8o.png",
      description: "Insulated bodies with temperature control for perishable goods transportation.",
      features: [
        "High-quality insulation system",
        "Temperature monitoring equipment",
        "Stainless steel interior",
        "Energy-efficient cooling",
        "Food-grade materials",
        "Easy cleaning and sanitization",
      ],
      specifications: {
        Insulation: "Polyurethane foam insulation",
        "Temperature Range": "-18°C to +25°C",
        Interior: "Stainless steel food-grade",
        "Cooling System": "12V/24V refrigeration units",
        Applications: "Food, pharmaceuticals, chemicals",
      },
      popular: false,
    },
    {
      id: "container",
      category: "specialty",
      title: "Container Body",
      subtitle: "Modular Design",
      price: "৳80,000 - ৳110,000",
      image: "/placeholder-zjjpb.png",
      description: "Standardized container bodies for efficient loading and unloading operations.",
      features: [
        "Standardized container dimensions",
        "Easy loading/unloading operations",
        "Stackable design for storage",
        "Secure locking mechanisms",
        "Weather-tight construction",
        "Intermodal compatibility",
      ],
      specifications: {
        Sizes: "10ft, 20ft, 40ft options",
        Material: "Corten steel construction",
        Doors: "Double swing rear doors",
        Locking: "Multi-point locking system",
        Standards: "ISO container specifications",
      },
      popular: false,
    },
  ]

  const categories = [
    { id: "all", name: "All Products", icon: <Package className="h-4 w-4" /> },
    { id: "covered-van", name: "Covered Van", icon: <Truck className="h-4 w-4" /> },
    { id: "open-truck", name: "Open Truck", icon: <Zap className="h-4 w-4" /> },
    { id: "specialty", name: "Specialty", icon: <Star className="h-4 w-4" /> },
  ]

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((product) => product.category === selectedCategory)

  const customServices = [
    {
      title: "Chicken & Egg Transport",
      description: "Specialized bodies for poultry transportation with proper ventilation",
      icon: <Shield className="h-6 w-6" />,
    },
    {
      title: "Food Truck Conversion",
      description: "Complete mobile kitchen setups with all necessary equipment",
      icon: <Wrench className="h-6 w-6" />,
    },
    {
      title: "Mobile Workshop",
      description: "Custom workshop bodies with tool storage and work surfaces",
      icon: <Award className="h-6 w-6" />,
    },
    {
      title: "Delivery Van Setup",
      description: "E-commerce optimized bodies with multiple compartments",
      icon: <Clock className="h-6 w-6" />,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h1 className="font-playfair font-bold text-4xl md:text-6xl text-foreground mb-6">Our Product Range</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Comprehensive solutions for all your commercial vehicle body needs, from standard designs to custom-built
              specifications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Package className="w-4 h-4 mr-2" />
                6+ Product Categories
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                Custom Solutions Available
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Award className="w-4 h-4 mr-2" />
                Premium Quality Materials
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Browse by Category</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Find the perfect truck body solution for your specific business needs
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12 gsap-slide-up">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center space-x-2"
                >
                  {category.icon}
                  <span>{category.name}</span>
                </Button>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 gsap-stagger">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  {product.popular && (
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" />
                        Popular
                      </Badge>
                    </div>
                  )}

                  <div className="relative overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <CardTitle className="font-playfair text-xl">{product.title}</CardTitle>
                        <p className="text-sm text-primary font-medium">{product.subtitle}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {product.price}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm leading-relaxed">{product.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <Tabs defaultValue="features" className="w-full">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="features" className="text-xs">
                          Features
                        </TabsTrigger>
                        <TabsTrigger value="specs" className="text-xs">
                          Specifications
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="features" className="mt-4">
                        <div className="space-y-2">
                          {product.features.slice(0, 4).map((feature, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-xs text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                          {product.features.length > 4 && (
                            <p className="text-xs text-primary">+{product.features.length - 4} more features</p>
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="specs" className="mt-4">
                        <div className="space-y-2">
                          {Object.entries(product.specifications)
                            .slice(0, 3)
                            .map(([key, value]) => (
                              <div key={key} className="flex justify-between text-xs">
                                <span className="font-medium text-muted-foreground">{key}:</span>
                                <span className="text-right max-w-[60%]">{value}</span>
                              </div>
                            ))}
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="flex gap-2 mt-6">
                      <Button size="sm" className="flex-1 group">
                        Get Quote
                        <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <Button size="sm" variant="outline">
                        Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Custom Solutions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Need something unique? We create tailored solutions for specialized business requirements
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger">
              {customServices.map((service, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-all hover:scale-105">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    {service.icon}
                  </div>
                  <h3 className="font-playfair font-bold text-lg mb-3">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center gsap-fade-in">
              <Card className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-primary/5 to-muted/30">
                <h3 className="font-playfair font-bold text-2xl mb-4">Have a Unique Requirement?</h3>
                <p className="text-muted-foreground mb-6">
                  Our engineering team can design and build custom truck bodies for any specialized application. From
                  concept to completion, we handle everything.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="group">
                    Discuss Your Project
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline">
                    View Custom Gallery
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Why Choose Our Products
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every product we manufacture meets the highest standards of quality and durability
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 gsap-stagger">
              <Card className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-playfair font-bold text-xl mb-3">Premium Materials</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We use only the finest grade steel and aluminum, sourced from trusted suppliers and tested for
                  quality.
                </p>
              </Card>

              <Card className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-playfair font-bold text-xl mb-3">Professional Finish</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Multi-stage painting process with automotive-grade paints ensures long-lasting, beautiful finishes.
                </p>
              </Card>

              <Card className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-playfair font-bold text-xl mb-3">Expert Craftsmanship</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our skilled craftsmen with decades of experience ensure every detail meets our exacting standards.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact our experts today to discuss your requirements and get a personalized quote for your truck body
              needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                Get Custom Quote
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Download Catalog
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
