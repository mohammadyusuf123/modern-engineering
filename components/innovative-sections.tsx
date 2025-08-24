"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Truck,
  Shield,
  Factory,
  Star,
  Zap,
  TrendingUp,
  Lightbulb,
  Gauge,
  Heart,
  ThumbsUp,
  MessageSquare,
  Play,
  Pause,
} from "lucide-react"

export function InnovativeSections() {
  const [activeTab, setActiveTab] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  // Auto-rotate tabs
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 4)
    }, 4000)

    return () => clearInterval(interval)
  }, [isPlaying])

  const features = [
    {
      title: "Advanced Manufacturing",
      description: "State-of-the-art equipment and precision engineering",
      icon: Factory,
      details:
        "14,500 sqft facility with cutting-edge technology and skilled craftsmen delivering superior quality truck bodies.",
      stats: "99.8% Quality Rate",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Customer Excellence",
      description: "100% satisfaction with personalized solutions",
      icon: Heart,
      details: "Dedicated support team ensuring every customer receives tailored solutions that exceed expectations.",
      stats: "100% Satisfaction",
      color: "from-red-500 to-pink-500",
    },
    {
      title: "Innovation Focus",
      description: "Continuous improvement and modern solutions",
      icon: Lightbulb,
      details: "Investing in R&D to bring the latest innovations in truck body design and manufacturing technology.",
      stats: "30+ Innovations",
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "Rapid Delivery",
      description: "Fast turnaround without compromising quality",
      icon: Zap,
      details:
        "Streamlined processes and efficient workflows ensuring quick delivery while maintaining our quality standards.",
      stats: "7-14 Days Delivery",
      color: "from-green-500 to-emerald-500",
    },
  ]

  const FeatureIcon = features[activeTab].icon

  return (
    <div className="space-y-16">
      {/* Interactive Feature Showcase */}
      <section className="py-16 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                What Makes Us Different
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover the innovative features that set Modern Engineering apart from the competition
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Tab Navigation */}
              <div className="space-y-4 gsap-slide-left">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-xl">Our Key Differentiators</h3>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => setIsPlaying(!isPlaying)} className="h-8 w-8 p-0">
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                {features.map((feature, index) => {
                  const IconComponent = feature.icon
                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        activeTab === index
                          ? "border-primary bg-primary/5 shadow-lg"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      }`}
                      onClick={() => {
                        setActiveTab(index)
                        setIsPlaying(false)
                      }}
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center`}
                        >
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg mb-1">{feature.title}</h4>
                          <p className="text-muted-foreground text-sm">{feature.description}</p>
                        </div>
                        {activeTab === index && (
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            Active
                          </Badge>
                        )}
                      </div>

                      {/* Progress bar */}
                      {activeTab === index && isPlaying && (
                        <div className="mt-3 w-full bg-muted rounded-full h-1">
                          <div
                            className="bg-primary h-1 rounded-full animate-pulse"
                            style={{ width: "100%", animation: "progress 4s linear infinite" }}
                          ></div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Feature Display */}
              <div className="gsap-slide-right">
                <Card className="p-8 bg-gradient-to-br from-card to-muted/20 border-2 border-primary/20 shadow-xl">
                  <div className="text-center">
                    <div
                      className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${features[activeTab].color} flex items-center justify-center mb-6`}
                    >
                      <FeatureIcon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="font-playfair font-bold text-2xl mb-4">{features[activeTab].title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{features[activeTab].details}</p>
                    <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full">
                      <Star className="h-4 w-4 text-primary" />
                      <span className="font-bold text-primary">{features[activeTab].stats}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Stats Dashboard */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Live Performance Dashboard
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Real-time insights into our manufacturing excellence and customer satisfaction
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger">
              {[
                {
                  title: "Active Projects",
                  value: "47",
                  change: "+12%",
                  icon: Truck,
                  color: "text-blue-500",
                  bgColor: "bg-blue-500/10",
                  trend: "up",
                },
                {
                  title: "Customer Rating",
                  value: "4.9",
                  change: "+0.2",
                  icon: ThumbsUp,
                  color: "text-green-500",
                  bgColor: "bg-green-500/10",
                  trend: "up",
                },
                {
                  title: "Delivery Speed",
                  value: "9.2",
                  change: "-1.1 days",
                  icon: Gauge,
                  color: "text-purple-500",
                  bgColor: "bg-purple-500/10",
                  trend: "up",
                },
                {
                  title: "Quality Score",
                  value: "99.8%",
                  change: "+0.3%",
                  icon: Shield,
                  color: "text-orange-500",
                  bgColor: "bg-orange-500/10",
                  trend: "up",
                },
              ].map((stat, index) => {
                const StatIcon = stat.icon
                return (
                  <Card
                    key={index}
                    className="p-6 hover:shadow-lg transition-all duration-300 group border-2 hover:border-primary/20"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <StatIcon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <Badge
                        variant="secondary"
                        className={`${stat.trend === "up" ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100"}`}
                      >
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {stat.change}
                      </Badge>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.title}</div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Voice Section */}
      <section className="py-16 bg-gradient-to-br from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 gsap-fade-in">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                What Our Customers Say
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Real feedback from businesses who trust Modern Engineering for their transportation needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 gsap-stagger">
              {[
                {
                  name: "Ahmed Hassan",
                  company: "Hassan Logistics Ltd.",
                  feedback:
                    "Outstanding quality and service! Our fleet efficiency improved by 40% after switching to Modern Engineering bodies.",
                  rating: 5,
                  image: "/professional-man.png",
                },
                {
                  name: "Fatima Rahman",
                  company: "Green Valley Foods",
                  feedback:
                    "The refrigerated bodies are perfect for our food delivery business. Temperature control is excellent and build quality is superb.",
                  rating: 5,
                  image: "/professional-woman-diverse.png",
                },
                {
                  name: "Mohammad Ali",
                  company: "City Construction Co.",
                  feedback:
                    "Heavy-duty bodies that can handle our toughest construction materials. Great investment for our business growth.",
                  rating: 5,
                  image: "/construction-manager.png",
                },
              ].map((testimonial, index) => (
                <Card
                  key={index}
                  className="p-6 hover:shadow-xl transition-all duration-300 group border-2 hover:border-primary/20"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">"{testimonial.feedback}"</p>
                  <div className="mt-4 flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    <span className="text-sm text-primary font-medium">Verified Customer</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
