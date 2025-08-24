"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import {
  CheckCircle,
  Star,
  ArrowRight,
  Calculator,
  Truck,
  Shield,
  Award,
  Phone,
  Mail,
  Info,
  Zap,
  Package,
} from "lucide-react"
import { ModernNavbar } from "@/components/modern-navbar"

export default function PricingPage() {
  const [selectedCategory, setSelectedCategory] = useState("covered-van")
  const [vehicleSize, setVehicleSize] = useState([3])
  const [customizations, setCustomizations] = useState<string[]>([])

  const pricingTiers = [
    {
      id: "basic",
      name: "Basic Package",
      subtitle: "Essential Features",
      price: "৳50,000",
      priceRange: "৳45,000 - ৳65,000",
      description: "Perfect for small businesses starting their commercial operations",
      features: [
        "Standard body construction",
        "Basic paint finish",
        "1-year warranty",
        "Standard installation",
        "Basic documentation",
      ],
      notIncluded: ["Custom design", "Premium materials", "Extended warranty", "After-sales service"],
      popular: false,
      savings: null,
    },
    {
      id: "standard",
      name: "Standard Package",
      subtitle: "Most Popular Choice",
      price: "৳75,000",
      priceRange: "৳65,000 - ৳95,000",
      description: "Comprehensive solution with quality materials and professional service",
      features: [
        "Premium body construction",
        "Multi-color paint options",
        "3-year warranty",
        "Professional installation",
        "Complete documentation",
        "Basic customization",
        "6-month maintenance",
      ],
      notIncluded: ["Advanced customization", "Premium accessories", "Extended support"],
      popular: true,
      savings: "Save ৳15,000",
    },
    {
      id: "premium",
      name: "Premium Package",
      subtitle: "Complete Solution",
      price: "৳110,000",
      priceRange: "৳95,000 - ৳150,000",
      description: "Full-featured package with premium materials and comprehensive support",
      features: [
        "Premium grade materials",
        "Custom design & branding",
        "5-year warranty",
        "White-glove installation",
        "Complete documentation",
        "Full customization",
        "12-month maintenance",
        "24/7 support hotline",
        "Priority service",
      ],
      notIncluded: [],
      popular: false,
      savings: "Save ৳25,000",
    },
  ]

  const productPricing = {
    "covered-van": [
      { name: "Corrugated Body", basePrice: 65000, range: "৳55,000 - ৳85,000", popular: true },
      { name: "Plain Body", basePrice: 70000, range: "৳60,000 - ৳90,000", popular: false },
      { name: "Insulated Body", basePrice: 95000, range: "৳80,000 - ৳120,000", popular: false },
    ],
    "open-truck": [
      { name: "Standard Truck Body", basePrice: 55000, range: "৳45,000 - ৳75,000", popular: true },
      { name: "Heavy Duty Body", basePrice: 75000, range: "৳65,000 - ৳95,000", popular: false },
      { name: "Aluminum Body", basePrice: 110000, range: "৳95,000 - ৳130,000", popular: false },
    ],
    specialty: [
      { name: "Refrigerated Body", basePrice: 175000, range: "৳150,000 - ৳200,000", popular: false },
      { name: "Container Body", basePrice: 95000, range: "৳80,000 - ৳110,000", popular: false },
      { name: "Custom Design", basePrice: 120000, range: "৳100,000 - ৳180,000", popular: true },
    ],
  }

  const customizationOptions = [
    { id: "paint", name: "Premium Paint", price: 8000 },
    { id: "branding", name: "Custom Branding", price: 12000 },
    { id: "interior", name: "Interior Upgrade", price: 15000 },
    { id: "doors", name: "Additional Doors", price: 10000 },
    { id: "lighting", name: "LED Lighting", price: 6000 },
    { id: "security", name: "Security Features", price: 18000 },
  ]

  const servicePricing = [
    {
      category: "Repair Services",
      services: [
        { name: "Minor Repairs", price: "৳2,000 - ৳8,000", duration: "1-2 days" },
        { name: "Major Repairs", price: "৳10,000 - ৳25,000", duration: "3-5 days" },
        { name: "Accident Repair", price: "৳15,000 - ৳50,000", duration: "5-10 days" },
      ],
    },
    {
      category: "Modification Services",
      services: [
        { name: "Height Adjustment", price: "৳8,000 - ৳15,000", duration: "2-3 days" },
        { name: "Length Extension", price: "৳12,000 - ৳25,000", duration: "3-5 days" },
        { name: "Interior Modification", price: "৳10,000 - ৳30,000", duration: "3-7 days" },
      ],
    },
    {
      category: "Maintenance Services",
      services: [
        { name: "Basic Maintenance", price: "৳2,500", duration: "Half day" },
        { name: "Complete Service", price: "৳5,000", duration: "1 day" },
        { name: "Premium Care", price: "৳8,500", duration: "1-2 days" },
      ],
    },
  ]

  const calculateEstimate = () => {
    const currentProducts = productPricing[selectedCategory as keyof typeof productPricing]
    const baseProduct = currentProducts[0]
    const sizeMultiplier = vehicleSize[0] / 3
    const customizationCost = customizations.reduce((total, customId) => {
      const custom = customizationOptions.find((opt) => opt.id === customId)
      return total + (custom?.price || 0)
    }, 0)

    return Math.round(baseProduct.basePrice * sizeMultiplier + customizationCost)
  }

  const toggleCustomization = (customId: string) => {
    setCustomizations((prev) => (prev.includes(customId) ? prev.filter((id) => id !== customId) : [...prev, customId]))
  }

  return (
    <div className="min-h-screen bg-background">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center gsap-fade-in">
            <h1 className="font-playfair font-bold text-4xl md:text-6xl text-foreground mb-6">Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Clear, competitive pricing with no hidden costs. Get the best value for your commercial vehicle needs with
              our comprehensive packages.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                No Hidden Costs
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Calculator className="w-4 h-4 mr-2" />
                Instant Estimates
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Award className="w-4 h-4 mr-2" />
                Best Value Guarantee
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Choose Your Package</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Select the package that best fits your needs and budget
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 gsap-stagger">
              {pricingTiers.map((tier) => (
                <Card
                  key={tier.id}
                  className={`relative ${
                    tier.popular ? "border-primary shadow-xl scale-105" : ""
                  } hover:shadow-lg transition-all`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  {tier.savings && (
                    <div className="absolute -top-3 right-4">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {tier.savings}
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center">
                    <CardTitle className="font-playfair text-2xl">{tier.name}</CardTitle>
                    <p className="text-sm text-primary font-medium">{tier.subtitle}</p>
                    <div className="text-4xl font-bold text-primary my-4">{tier.price}</div>
                    <p className="text-sm text-muted-foreground">{tier.priceRange}</p>
                    <CardDescription className="mt-4">{tier.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {tier.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}

                      {tier.notIncluded.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3 opacity-50">
                          <div className="h-4 w-4 border border-muted-foreground rounded-full flex-shrink-0" />
                          <span className="text-sm text-muted-foreground line-through">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full" variant={tier.popular ? "default" : "outline"}>
                      Choose {tier.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Pricing */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Product Pricing</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Detailed pricing for our complete range of truck body products
              </p>
            </div>

            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="covered-van">Covered Van</TabsTrigger>
                <TabsTrigger value="open-truck">Open Truck</TabsTrigger>
                <TabsTrigger value="specialty">Specialty</TabsTrigger>
              </TabsList>

              {Object.entries(productPricing).map(([category, products]) => (
                <TabsContent key={category} value={category}>
                  <div className="grid md:grid-cols-3 gap-6 gsap-stagger">
                    {products.map((product, index) => (
                      <Card key={index} className="hover:shadow-lg transition-all">
                        {product.popular && (
                          <div className="absolute top-4 right-4">
                            <Badge variant="secondary" className="text-xs">
                              Popular
                            </Badge>
                          </div>
                        )}

                        <CardHeader>
                          <CardTitle className="font-playfair text-xl">{product.name}</CardTitle>
                          <div className="text-2xl font-bold text-primary">৳{product.basePrice.toLocaleString()}</div>
                          <p className="text-sm text-muted-foreground">{product.range}</p>
                        </CardHeader>

                        <CardContent>
                          <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                            <div className="flex justify-between">
                              <span>Base Price:</span>
                              <span>৳{product.basePrice.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Installation:</span>
                              <span>Included</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Warranty:</span>
                              <span>3 Years</span>
                            </div>
                          </div>

                          <Button className="w-full group">
                            Get Quote
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Price Calculator */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Price Calculator</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Get an instant estimate for your custom truck body requirements
              </p>
            </div>

            <Card className="gsap-slide-up">
              <CardHeader>
                <CardTitle className="font-playfair text-2xl flex items-center">
                  <Calculator className="mr-3 h-6 w-6" />
                  Custom Estimate
                </CardTitle>
                <CardDescription>Configure your requirements to get an accurate price estimate</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-3 block">Vehicle Size (Tons)</label>
                  <Slider
                    value={vehicleSize}
                    onValueChange={setVehicleSize}
                    max={7}
                    min={1}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>1 Ton</span>
                    <span className="font-medium">{vehicleSize[0]} Tons</span>
                    <span>7 Tons</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block">Customizations</label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {customizationOptions.map((option) => (
                      <div
                        key={option.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-all ${
                          customizations.includes(option.id)
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => toggleCustomization(option.id)}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{option.name}</span>
                          <span className="text-sm text-primary">+৳{option.price.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Estimated Total:</span>
                    <span className="text-2xl font-bold text-primary">৳{calculateEstimate().toLocaleString()}</span>
                  </div>

                  <div className="flex gap-4">
                    <Button className="flex-1 group">
                      Get Detailed Quote
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="outline">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Expert
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Pricing */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Service Pricing</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Transparent pricing for all our maintenance and repair services
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 gsap-stagger">
              {servicePricing.map((category, index) => (
                <Card key={index} className="hover:shadow-lg transition-all">
                  <CardHeader>
                    <CardTitle className="font-playfair text-xl">{category.category}</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      {category.services.map((service, serviceIndex) => (
                        <div key={serviceIndex} className="border-b border-border/50 pb-3 last:border-0">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-medium text-sm">{service.name}</span>
                            <Badge variant="outline" className="text-xs">
                              {service.price}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{service.duration}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Financing Options</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Flexible payment options to help you get the truck body you need without straining your budget
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 gsap-stagger">
              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-playfair font-bold text-lg mb-3">Installment Plans</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Spread your payments over 6-24 months with competitive interest rates
                </p>
                <Badge variant="outline">0% Interest for 6 months</Badge>
              </Card>

              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-playfair font-bold text-lg mb-3">Trade-In Program</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get credit for your old truck body towards your new purchase
                </p>
                <Badge variant="outline">Up to ৳25,000 Credit</Badge>
              </Card>

              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-playfair font-bold text-lg mb-3">Corporate Packages</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Special pricing and terms for fleet purchases and corporate clients
                </p>
                <Badge variant="outline">Volume Discounts Available</Badge>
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
              Contact our pricing specialists today for a personalized quote tailored to your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                Get Custom Quote
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                <Mail className="mr-2 h-4 w-4" />
                Email Pricing Team
              </Button>
            </div>

            <div className="mt-8 p-4 bg-card rounded-lg border inline-block">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Info className="h-4 w-4" />
                <span>
                  All prices include installation and basic warranty. Custom requirements may affect final pricing.
                </span>
              </div>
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
