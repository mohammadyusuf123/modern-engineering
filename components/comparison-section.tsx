"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, X, Star } from "lucide-react"

export function ComparisonSection() {
  const [selectedPlan, setSelectedPlan] = useState("premium")

  const features = [
    { name: "Premium Materials", basic: false, standard: true, premium: true },
    { name: "Custom Design", basic: false, standard: false, premium: true },
    { name: "Multi-Color Paint", basic: false, standard: true, premium: true },
    { name: "Warranty (Years)", basic: "1", standard: "3", premium: "5" },
    { name: "Installation Support", basic: false, standard: true, premium: true },
    { name: "After-Sales Service", basic: false, standard: true, premium: true },
    { name: "Free Maintenance", basic: false, standard: false, premium: true },
    { name: "24/7 Support", basic: false, standard: false, premium: true },
  ]

  const plans = [
    {
      id: "basic",
      name: "Basic",
      price: "৳50,000",
      description: "Essential truck body solution",
      popular: false,
    },
    {
      id: "standard",
      name: "Standard",
      price: "৳75,000",
      description: "Most popular choice",
      popular: true,
    },
    {
      id: "premium",
      name: "Premium",
      price: "৳100,000",
      description: "Complete solution with all features",
      popular: false,
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 gsap-fade-in">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Compare Our Solutions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect package that fits your needs and budget
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 gsap-stagger">
            {/* Feature List */}
            <div className="lg:col-span-1">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="py-3 border-b border-border/50 last:border-0">
                      <span className="text-sm font-medium">{feature.name}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Plan Comparison */}
            {plans.map((plan) => (
              <div key={plan.id} className="lg:col-span-1">
                <Card
                  className={`h-full relative ${
                    plan.popular ? "border-primary shadow-lg scale-105" : ""
                  } ${selectedPlan === plan.id ? "ring-2 ring-primary" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center">
                    <CardTitle className="font-playfair text-xl">{plan.name}</CardTitle>
                    <div className="text-2xl font-bold text-primary">{plan.price}</div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {features.map((feature, index) => (
                      <div key={index} className="py-3 border-b border-border/50 last:border-0 flex justify-center">
                        {typeof feature[plan.id as keyof typeof feature] === "boolean" ? (
                          feature[plan.id as keyof typeof feature] ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground" />
                          )
                        ) : (
                          <span className="text-sm font-medium">{feature[plan.id as keyof typeof feature]}</span>
                        )}
                      </div>
                    ))}

                    <Button
                      className="w-full mt-6"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => setSelectedPlan(plan.id)}
                    >
                      {selectedPlan === plan.id ? "Selected" : "Choose Plan"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-sm text-muted-foreground gsap-fade-in">
            <p>* Prices are indicative and may vary based on chassis type and customization requirements</p>
          </div>
        </div>
      </div>
    </section>
  )
}
