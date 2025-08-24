"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Truck, Menu, X, ChevronDown, Phone, Mail, Sparkles } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export function ModernNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home", type: "link" },
    { href: "/about", label: "About", type: "link" },
    {
      href: "/products",
      label: "Products",
      type: "dropdown",
      items: [
        { href: "/products", label: "Product Range" },
        { href: "/products", label: "View All Products" },
        { href: "/products#corrugated", label: "Corrugated Body" },
        { href: "/products#plain", label: "Plain Body" },
        { href: "/products#truck", label: "Truck Body" },
        { href: "/products#custom", label: "Custom Solutions" },
      ],
    },
    {
      href: "/services",
      label: "Services",
      type: "dropdown",
      items: [
        { href: "/services", label: "Our Services" },
        { href: "/services", label: "View All Services" },
        { href: "/services#manufacturing", label: "Manufacturing" },
        { href: "/services#repair", label: "Repair & Maintenance" },
        { href: "/services#modification", label: "Modifications" },
        { href: "/services#emergency", label: "Emergency Support" },
      ],
    },
    { href: "/pricing", label: "Pricing", type: "link" },
    { href: "/contact", label: "Contact", type: "link" },
  ]

  const handleNavigation = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) {
        const navbarHeight = 120
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - navbarHeight

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    } else if (href === "/" && window.location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else if (href.includes("#") && !href.startsWith("#")) {
      const [path, hash] = href.split("#")
      if (window.location.pathname === path) {
        const element = document.querySelector(`#${hash}`)
        if (element) {
          const navbarHeight = 120
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
          const offsetPosition = elementPosition - navbarHeight

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }
      } else {
        window.location.href = href
      }
    } else {
      window.location.href = href
    }
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <>
      {/* <div 
      className="bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground py-2 text-sm relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                <Phone className="h-3 w-3 animate-pulse" />
                <span className="font-medium">+880 1XXX-XXXXXX</span>
              </div>
              <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                <Mail className="h-3 w-3" />
                <span className="font-medium">info@modernengineering.com.bd</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Badge
                variant="secondary"
                className="text-xs bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 transition-colors duration-300 animate-bounce"
              >
                <Sparkles className="h-3 w-3 mr-1" />
                30+ Years Experience
              </Badge>
              <Badge
                variant="secondary"
                className="text-xs bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 transition-colors duration-300"
              >
                24/7 Emergency Support
              </Badge>
            </div>
          </div>
        </div>
      </div> */}
 
   {/* ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl border-b shadow-lg transform scale-[0.98]"
            : "bg-background/80 backdrop-blur-sm"
        }`} */}

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500bg-background/80 backdrop-blur-sm`}
      >
        <div className="bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground py-2 text-sm relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
    <div className="container mx-auto px-4 relative z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
            <Phone className="h-3 w-3 animate-pulse" />
            <span className="font-medium">+880 1819-100932</span>
          </div>
          <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
            <Mail className="h-3 w-3" />
            <span className="font-medium">modernengg.bd@gmail.com</span>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <Badge
            variant="secondary"
            className="text-xs bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 transition-colors duration-300 animate-bounce"
          >
            <Sparkles className="h-3 w-3 mr-1" />
            30+ Years Experience
          </Badge>
          <Badge
            variant="secondary"
            className="text-xs bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 transition-colors duration-300"
          >
            24/7 Emergency Support
          </Badge>
        </div>
      </div>
    </div>
  </div>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => handleNavigation("/")}>
              <div className="relative">
                <Truck className="h-8 w-8 text-primary transition-all duration-500 group-hover:scale-125 group-hover:rotate-12" />
                <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-primary/40 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 blur-md animate-pulse"></div>
              </div>
              <div>
                <h1 className="font-playfair font-bold text-xl text-foreground group-hover:text-primary transition-all duration-300 group-hover:scale-105">
                  Modern Engineering
                </h1>
                <p className="text-xs text-muted-foreground group-hover:text-primary/70 transition-colors duration-300">
                  Since 1990
                </p>
              </div>
            </div>

            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <div key={item.href} className="relative group">
                  {item.type === "dropdown" ? (
                   // Desktop Dropdown
<div className="relative">
  <button
    onClick={() =>
      setActiveDropdown(activeDropdown === item.href ? null : item.href)
    }
    className="flex items-center space-x-1 text-foreground hover:text-primary transition-all duration-300 font-medium group py-2 px-3 rounded-lg hover:bg-primary/5"
  >
    <span>{item.label}</span>
    <ChevronDown
      className={`h-4 w-4 transition-transform duration-300 ${
        activeDropdown === item.href ? "rotate-180" : ""
      }`}
    />
  </button>

  {activeDropdown === item.href && (
    <div className="absolute top-full left-0 mt-2 w-56 bg-background/95 backdrop-blur-xl border rounded-xl shadow-2xl py-3 z-50 animate-in slide-in-from-top-2 duration-200">
      {item.items?.map((subItem, index) => (
        <button
          key={subItem.href}
          onClick={() => handleNavigation(subItem.href)}
          className="block w-full text-left px-4 py-3 text-sm text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200 mx-2 rounded-lg"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {subItem.label}
        </button>
      ))}
    </div>
  )}
</div>
                  ) : (
                    <button
                      onClick={() => handleNavigation(item.href)}
                      className="relative text-foreground hover:text-primary transition-all duration-300 font-medium group py-2 px-3 rounded-lg hover:bg-primary/5"
                    >
                      {item.label}
                      <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-primary/60 transition-all duration-300 group-hover:w-3/4 rounded-full"></span>
                    </button>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-4">
              <ThemeToggle />
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleNavigation("/contact")}
                className="font-medium px-4 transition-all duration-300 hover:scale-105 hover:shadow-lg border-2 hover:border-primary/50"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Us
              </Button>
              <Button
                size="sm"
                onClick={() => handleNavigation("/contact")}
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-medium px-6 transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg"
              >
                Get Quote
                <Sparkles className="h-4 w-4 ml-2" />
              </Button>
            </div>

            <div className="lg:hidden flex items-center space-x-2">
              <ThemeToggle />
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between pb-6 border-b">
                      <div className="flex items-center space-x-2">
                        <Truck className="h-6 w-6 text-primary" />
                        <span className="font-playfair font-bold text-lg">Modern Engineering</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="h-8 w-8"
                      >
                        {/* <X className="h-4 w-4" /> */}
                      </Button>
                    </div>

                    <nav className="flex-1 py-6">
                      <div className="space-y-2">
                        {navItems.map((item) => (
                          <div key={item.href}>
                            {item.type === "dropdown" ? (
                              <div>
                                <button
                                  onClick={() => handleNavigation(item.href)}
                                  className="flex items-center justify-between w-full py-3 px-4 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-300 font-medium"
                                >
                                  <span>{item.label}</span>
                                  <ChevronDown className="h-4 w-4" />
                                </button>
                                <div className="ml-4 mt-1 space-y-1">
                                  {item.items?.map((subItem) => (
                                    <button
                                      key={subItem.href}
                                      onClick={() => handleNavigation(subItem.href)}
                                      className="block w-full text-left py-2 px-4 text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-300"
                                    >
                                      {subItem.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleNavigation(item.href)}
                                className="block w-full text-left py-3 px-4 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-300 font-medium"
                              >
                                {item.label}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </nav>

                    <div className="pt-6 border-t space-y-3">
                      <Button
                        variant="outline"
                        className="w-full font-medium bg-transparent"
                        onClick={() => handleNavigation("/contact")}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </Button>
                      <Button
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                        onClick={() => handleNavigation("/contact")}
                      >
                        Get Quote Now
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
