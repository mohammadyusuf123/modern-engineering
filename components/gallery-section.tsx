"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface GalleryItem {
  id: number
  title: string
  category: string
  image: string
  description: string
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Corrugated Van Body",
    category: "Corrugated",
    image: "/placeholder.svg?height=300&width=400&text=Corrugated+Van",
    description: "Heavy-duty corrugated body for industrial cargo",
  },
  {
    id: 2,
    title: "Plain Commercial Body",
    category: "Plain",
    image: "/placeholder.svg?height=300&width=400&text=Plain+Body",
    description: "Clean design perfect for branding",
  },
  {
    id: 3,
    title: "Open Truck Body",
    category: "Truck",
    image: "/placeholder.svg?height=300&width=400&text=Truck+Body",
    description: "Versatile open body for various cargo types",
  },
  {
    id: 4,
    title: "Custom Food Truck",
    category: "Custom",
    image: "/placeholder.svg?height=300&width=400&text=Food+Truck",
    description: "Specialized food service vehicle conversion",
  },
  {
    id: 5,
    title: "Aluminum Body",
    category: "Custom",
    image: "/placeholder.svg?height=300&width=400&text=Aluminum+Body",
    description: "Lightweight aluminum construction",
  },
  {
    id: 6,
    title: "Container Installation",
    category: "Custom",
    image: "/placeholder.svg?height=300&width=400&text=Container",
    description: "Professional container mounting service",
  },
]

const categories = ["All", "Corrugated", "Plain", "Truck", "Custom"]

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems =
    activeCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Our Work Gallery</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our diverse portfolio of truck body manufacturing projects
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={`${
                  activeCategory === category ? "bg-primary text-primary-foreground" : "hover:bg-primary/10"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-48 object-cover" />
                  <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground">{item.category}</Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-playfair font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No items found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
