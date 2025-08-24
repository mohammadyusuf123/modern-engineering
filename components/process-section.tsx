import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ClipboardList, Wrench, Palette, CheckCircle } from "lucide-react"

const processSteps = [
  {
    step: 1,
    icon: <ClipboardList className="h-8 w-8 text-primary" />,
    title: "Consultation & Design",
    description: "We discuss your requirements and create detailed specifications tailored to your business needs.",
    duration: "1-2 days",
  },
  {
    step: 2,
    icon: <Wrench className="h-8 w-8 text-primary" />,
    title: "Manufacturing",
    description: "Our skilled craftsmen build your truck body using premium materials and proven techniques.",
    duration: "5-10 days",
  },
  {
    step: 3,
    icon: <Palette className="h-8 w-8 text-primary" />,
    title: "Finishing & Painting",
    description: "Professional painting and finishing touches to ensure durability and aesthetic appeal.",
    duration: "2-3 days",
  },
  {
    step: 4,
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: "Quality Check & Delivery",
    description: "Thorough quality inspection followed by on-time delivery to your location.",
    duration: "1 day",
  },
]

export function ProcessSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
              Our Manufacturing Process
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From consultation to delivery, we ensure quality at every step
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative">
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader className="text-center pb-4">
                    <div className="flex justify-center mb-4">
                      <div className="relative">
                        <div className="p-4 bg-primary/10 rounded-full">{step.icon}</div>
                        <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center p-0">
                          {step.step}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="font-playfair text-lg">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{step.description}</p>
                    <Badge variant="outline" className="text-xs">
                      {step.duration}
                    </Badge>
                  </CardContent>
                </Card>

                {/* Connection line for desktop */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30 transform -translate-y-1/2 z-10" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-card p-6 rounded-lg border max-w-2xl mx-auto">
              <h3 className="font-playfair font-bold text-xl mb-3">Total Timeline</h3>
              <p className="text-muted-foreground mb-4">
                Complete manufacturing and delivery typically takes 9-16 days depending on customization requirements.
              </p>
              <Badge className="bg-primary/10 text-primary border-primary/20">Fast & Reliable Service</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
