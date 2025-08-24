"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Award, Clock, CheckCircle, Star, ArrowRight, Play, Pause, RotateCcw } from "lucide-react"

export function InteractiveFeatures() {
  const [activeTab, setActiveTab] = useState("quality")
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(0)

  // Auto-rotate tabs
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          const tabs = ["quality", "experience", "innovation", "service"]
          const currentIndex = tabs.indexOf(activeTab)
          const nextIndex = (currentIndex + 1) % tabs.length
          setActiveTab(tabs[nextIndex])
          return 0
        }
        return prev + 2
      })
    }, 100)

    return () => clearInterval(interval)
  }, [activeTab, isPlaying])

  const resetProgress = () => {
    setProgress(0)
  }

  return (
    <section className="py-16 bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 gsap-fade-in">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Why We're Different</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover what sets Modern Engineering apart in the competitive truck body manufacturing industry
            </p>
          </div>

          <div className="gsap-slide-up">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="flex justify-center mb-8">
                <div className="flex items-center space-x-4 bg-card p-2 rounded-lg border">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="quality" className="text-xs">
                      Quality
                    </TabsTrigger>
                    <TabsTrigger value="experience" className="text-xs">
                      Experience
                    </TabsTrigger>
                    <TabsTrigger value="innovation" className="text-xs">
                      Innovation
                    </TabsTrigger>
                    <TabsTrigger value="service" className="text-xs">
                      Service
                    </TabsTrigger>
                  </TabsList>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={resetProgress}>
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <Progress value={progress} className="h-1" />
              </div>

              <TabsContent value="quality" className="mt-0">
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Award className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="font-playfair">Premium Quality Standards</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-muted-foreground mb-4">
                          We use only premium grade materials and maintain strict quality control throughout our
                          manufacturing process.
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">ISO certified materials</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">Multi-stage quality inspection</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">Lifetime warranty on workmanship</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Quality Metrics</h4>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Customer Satisfaction</span>
                              <span>98%</span>
                            </div>
                            <Progress value={98} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>On-Time Delivery</span>
                              <span>95%</span>
                            </div>
                            <Progress value={95} className="h-2" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="experience" className="mt-0">
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="font-playfair">30+ Years of Excellence</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">1990</div>
                        <p className="text-sm text-muted-foreground">Founded by Late Al-Haj Mominul Haque</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">2009</div>
                        <p className="text-sm text-muted-foreground">Established 14,500 sqft factory facility</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">2024</div>
                        <p className="text-sm text-muted-foreground">Market leader with 5000+ satisfied customers</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="innovation" className="mt-0">
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Star className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="font-playfair">Continuous Innovation</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Latest Innovations</h4>
                        <div className="space-y-3">
                          <Badge variant="secondary" className="mr-2">
                            Advanced Welding Technology
                          </Badge>
                          <Badge variant="secondary" className="mr-2">
                            Custom Design Software
                          </Badge>
                          <Badge variant="secondary" className="mr-2">
                            Eco-Friendly Paint Systems
                          </Badge>
                          <Badge variant="secondary" className="mr-2">
                            Modular Body Designs
                          </Badge>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">R&D Focus Areas</h4>
                        <ul className="space-y-2 text-sm">
                          <li>Lightweight composite materials</li>
                          <li>Aerodynamic body designs</li>
                          <li>Smart loading systems</li>
                          <li>Sustainable manufacturing</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="service" className="mt-0">
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="font-playfair">Exceptional Service</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Service Highlights</h4>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <div>
                              <p className="font-medium text-sm">24/7 Customer Support</p>
                              <p className="text-xs text-muted-foreground">Round-the-clock assistance</p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <div>
                              <p className="font-medium text-sm">Free Consultation</p>
                              <p className="text-xs text-muted-foreground">Expert advice on body selection</p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <div>
                              <p className="font-medium text-sm">After-Sales Support</p>
                              <p className="text-xs text-muted-foreground">Comprehensive maintenance services</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-3">Service Stats</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Response Time</span>
                            <Badge variant="outline">Less than 2 hours</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Service Coverage</span>
                            <Badge variant="outline">Nationwide</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Technicians</span>
                            <Badge variant="outline">50+ Experts</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="mt-12 text-center gsap-fade-in">
            <Button size="lg" className="group">
              Get Your Custom Quote
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
