import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

interface ProductCardProps {
  title: string
  description: string
  features: string[]
  availability: string
}

export function ProductCard({ title, description, features, availability }: ProductCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-playfair">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm mb-2">Features:</h4>
          <ul className="space-y-1">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Badge variant="outline" className="text-xs">
            {availability}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
