"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Truck,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
  Award,
  Shield,
  Users,
  Star,
  CheckCircle,
  Globe,
  Wrench,
  Factory,
  HeadphonesIcon,
  Sparkles,
  TrendingUp,
  Heart,
  Zap,
} from "lucide-react"

export function EnhancedFooter() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ]

  const products = [
    { href: "/products#corrugated", label: "Corrugated Body" },
    { href: "/products#plain", label: "Plain Body" },
    { href: "/products#truck", label: "Truck Body" },
    { href: "/products#custom", label: "Custom Solutions" },
  ]

  const services = [
    { href: "/services#manufacturing", label: "Manufacturing" },
    { href: "/services#repair", label: "Repair Services" },
    { href: "/services#modification", label: "Modifications" },
    { href: "/services#emergency", label: "Emergency Support" },
  ]

  const socialLinks = [
    { icon: <Facebook className="h-4 w-4" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="h-4 w-4" />, href: "#", label: "Twitter" },
    { icon: <Instagram className="h-4 w-4" />, href: "#", label: "Instagram" },
    { icon: <Linkedin className="h-4 w-4" />, href: "#", label: "LinkedIn" },
  ]

  return (
    <footer className="bg-card border-t">
      <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-primary/15 rounded-full blur-2xl animate-pulse"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto gsap-fade-in">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary/80 rounded-full flex items-center justify-center shadow-lg">
                    <Mail className="h-8 w-8 text-primary-foreground animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <Badge variant="secondary" className="bg-primary/30 text-primary border-primary/40 animate-bounce">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Stay Connected
                    </Badge>
                    <Badge variant="outline" className="text-xs bg-background/50 backdrop-blur-sm">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      5,000+ Subscribers
                    </Badge>
                  </div>
                </div>
                <h3 className="font-playfair font-bold text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                  Get Industry Updates &{" "}
                  <span className="text-primary bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                    Exclusive Offers
                  </span>
                </h3>
                <p className="text-muted-foreground text-xl leading-relaxed mb-8">
                  Join thousands of professionals who trust Modern Engineering for the latest insights on truck body
                  manufacturing, maintenance tips, and special promotions delivered straight to your inbox.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center space-x-3 p-4 bg-background/30 backdrop-blur-sm rounded-xl border border-primary/20">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">Industry Insights</span>
                      <p className="text-sm text-muted-foreground">Weekly updates</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-background/30 backdrop-blur-sm rounded-xl border border-primary/20">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">Exclusive Offers</span>
                      <p className="text-sm text-muted-foreground">Member-only deals</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-background/90 backdrop-blur-xl p-10 rounded-3xl border-2 border-primary/20 shadow-2xl">
                <div className="text-center mb-8">
                  <h4 className="font-bold text-2xl mb-2">Subscribe Now</h4>
                  <p className="text-muted-foreground">Join our community of industry professionals</p>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      className="flex-1 h-14 text-base border-2 focus:border-primary/50 rounded-xl"
                    />
                    <Button
                      size="lg"
                      className="group gsap-magnetic h-14 px-10 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Subscribe Now
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-center space-x-6 pt-4">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-muted-foreground">Secure & Private</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-red-500" />
                      <span className="text-xs text-muted-foreground">No Spam Ever</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span className="text-xs text-muted-foreground">Instant Access</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-6 text-center opacity-70">
                  By subscribing, you agree to our Privacy Policy and Terms of Service. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-12 gsap-stagger">
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="relative">
                    <Truck className="h-12 w-12 text-primary" />
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-primary/40 rounded-full blur-lg animate-pulse"></div>
                  </div>
                  <div>
                    <span className="font-playfair font-bold text-3xl text-foreground">Modern Engineering</span>
                    <div className="flex items-center space-x-3 mt-2">
                      <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/30">
                        <Star className="h-3 w-3 mr-1" />
                        Since 1990
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-xs bg-gradient-to-r from-primary/10 to-primary/20 text-primary border-primary/30"
                      >
                        <Award className="h-3 w-3 mr-1" />
                        Market Leader
                      </Badge>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                  Bangladesh's premier truck body manufacturer with over three decades of excellence. We combine
                  traditional craftsmanship with cutting-edge technology to deliver superior commercial vehicle
                  solutions that drive your business forward and exceed expectations.
                </p>

                <div className="space-y-4 mb-10">
                  <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-muted/50 transition-all duration-300 group border border-transparent hover:border-primary/20">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <span className="font-semibold text-base">+880 1XXX-XXXXXX</span>
                      <p className="text-sm text-muted-foreground">24/7 Emergency Support Available</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-muted/50 transition-all duration-300 group border border-transparent hover:border-primary/20">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <span className="font-semibold text-base">info@modernengineering.com.bd</span>
                      <p className="text-sm text-muted-foreground">Get instant quotes & consultations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 p-4 rounded-xl hover:bg-muted/50 transition-all duration-300 group border border-transparent hover:border-primary/20">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-primary/20 rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <span className="font-semibold text-base">14,500 sqft Manufacturing Facility</span>
                      <p className="text-sm text-muted-foreground">State-of-the-art factory in Dhaka, Bangladesh</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-muted/50 transition-all duration-300 group border border-transparent hover:border-primary/20">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <span className="font-semibold text-base">Saturday - Thursday: 9 AM - 6 PM</span>
                      <p className="text-sm text-muted-foreground">Friday: Closed for prayers</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-lg mb-4">Connect With Us</p>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="icon"
                        className="h-12 w-12 gsap-magnetic bg-transparent hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:scale-110 border-2"
                        aria-label={social.label}
                      >
                        {social.icon}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-playfair font-bold text-xl mb-8 text-foreground">Quick Links</h4>
                <div className="space-y-4">
                  {quickLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="block text-muted-foreground hover:text-primary transition-all duration-300 text-base py-2 hover:translate-x-2 transform hover:font-medium"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Products */}
              <div>
                <h4 className="font-playfair font-bold text-xl mb-8 text-foreground">Products</h4>
                <div className="space-y-4">
                  {products.map((product, index) => (
                    <a
                      key={index}
                      href={product.href}
                      className="block text-muted-foreground hover:text-primary transition-all duration-300 text-base py-2 hover:translate-x-2 transform hover:font-medium"
                    >
                      {product.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-playfair font-bold text-xl mb-8 text-foreground">Services</h4>
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <a
                      key={index}
                      href={service.href}
                      className="block text-muted-foreground hover:text-primary transition-all duration-300 text-base py-2 hover:translate-x-2 transform hover:font-medium"
                    >
                      {service.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="my-16" />

            {/* <div className="mb-16 gsap-stagger">
              <div className="text-center mb-12">
                <h4 className="font-playfair font-bold text-3xl text-foreground mb-4">
                  Our Credentials & Achievements
                </h4>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Trusted certifications and achievements that define our excellence in the industry
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <Card className="text-center p-8 bg-gradient-to-br from-primary/5 via-background to-primary/10 hover:shadow-2xl transition-all duration-500 group border-2 hover:border-primary/30 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h5 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors duration-300">
                    ISO 9001:2015
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Quality Management System Certified for Excellence
                  </p>
                </Card>

                <Card className="text-center p-8 bg-gradient-to-br from-primary/5 via-background to-primary/10 hover:shadow-2xl transition-all duration-500 group border-2 hover:border-primary/30 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h5 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors duration-300">
                    Safety Compliant
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    National Safety Standards Certified & Approved
                  </p>
                </Card>

                <Card className="text-center p-8 bg-gradient-to-br from-primary/5 via-background to-primary/10 hover:shadow-2xl transition-all duration-500 group border-2 hover:border-primary/30 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h5 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors duration-300">
                    5000+ Customers
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Satisfied Clients Across Bangladesh & Beyond
                  </p>
                </Card>

                <Card className="text-center p-8 bg-gradient-to-br from-primary/5 via-background to-primary/10 hover:shadow-2xl transition-all duration-500 group border-2 hover:border-primary/30 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Factory className="h-8 w-8 text-primary" />
                  </div>
                  <h5 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors duration-300">
                    Made in Bangladesh
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Proudly Supporting Local Economy & Growth
                  </p>
                </Card>
              </div>
            </div> */}

            {/* <Separator className="mb-12" />

            <div className="gsap-fade-in">
              <div className="grid md:grid-cols-3 gap-8 items-center mb-8">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge variant="outline" className="text-sm bg-primary/10 text-primary border-primary/30 px-3 py-1">
                      <Star className="h-4 w-4 mr-1" />
                      Established 1990
                    </Badge>
                    <Badge variant="outline" className="text-sm bg-primary/10 text-primary border-primary/30 px-3 py-1">
                      <Award className="h-4 w-4 mr-1" />
                      30+ Years Experience
                    </Badge>
                  </div>
                  <p className="text-base text-muted-foreground font-medium">
                    &copy; 2024 Modern Engineering. All rights reserved.
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Proudly serving Bangladesh's transportation industry with excellence and integrity
                  </p>
                </div>

                <div className="text-center">
                  <Badge
                    variant="outline"
                    className="text-sm bg-gradient-to-r from-primary/10 to-primary/20 text-primary border-primary/30 px-4 py-2 mb-3"
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Made in Bangladesh with Pride
                  </Badge>
                  <p className="text-sm text-muted-foreground">
                    Contributing to national economic growth through quality manufacturing
                  </p>
                </div>

                <div className="text-right">
                  <div className="bg-gradient-to-r from-primary/10 to-primary/20 p-4 rounded-xl border border-primary/30 mb-4">
                    <div className="flex justify-end items-center space-x-3 mb-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-sm bg-background/50 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
                      >
                        <HeadphonesIcon className="h-4 w-4 mr-2" />
                        24/7 Support
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-sm bg-background/50 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
                      >
                        <Wrench className="h-4 w-4 mr-2" />
                        Emergency Service
                      </Button>
                    </div>
                    <p className="text-sm font-bold text-primary">Emergency Hotline: +880 1XXX-XXXXXX</p>
                  </div>
                </div>
              </div>

              <div className="text-center pt-8 border-t-2 border-primary/20">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Modern Engineering - Your trusted partner in commercial vehicle solutions.
                  <span className="text-primary font-bold text-lg block mt-2">
                    Building Bangladesh's transportation future, one truck at a time.
                  </span>
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  )
}
