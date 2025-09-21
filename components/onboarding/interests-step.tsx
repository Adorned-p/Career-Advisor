"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Code, Palette, TrendingUp, Stethoscope, GraduationCap, Wrench, Camera, Heart } from "lucide-react"

interface InterestsStepProps {
  onDataChange: (data: any) => void
}

const interestCategories = [
  {
    id: "technology",
    title: "Technology & Programming",
    icon: Code,
    description: "Software development, AI, cybersecurity",
    subcategories: ["Web Development", "Mobile Apps", "AI/ML", "Cybersecurity", "Data Science", "Cloud Computing"],
  },
  {
    id: "design",
    title: "Design & Creative",
    icon: Palette,
    description: "Visual design, user experience, creative arts",
    subcategories: ["UI/UX Design", "Graphic Design", "Animation", "Photography", "Video Production", "Fashion Design"],
  },
  {
    id: "business",
    title: "Business & Finance",
    icon: TrendingUp,
    description: "Entrepreneurship, finance, consulting",
    subcategories: ["Entrepreneurship", "Investment Banking", "Consulting", "Marketing", "Sales", "Operations"],
  },
  {
    id: "healthcare",
    title: "Healthcare & Medicine",
    icon: Stethoscope,
    description: "Medical practice, research, healthcare technology",
    subcategories: ["Medicine", "Nursing", "Pharmacy", "Medical Research", "Healthcare IT", "Public Health"],
  },
  {
    id: "education",
    title: "Education & Training",
    icon: GraduationCap,
    description: "Teaching, curriculum development, educational technology",
    subcategories: [
      "K-12 Teaching",
      "Higher Education",
      "Corporate Training",
      "EdTech",
      "Curriculum Design",
      "Research",
    ],
  },
  {
    id: "engineering",
    title: "Engineering & Manufacturing",
    icon: Wrench,
    description: "Mechanical, electrical, civil engineering",
    subcategories: [
      "Mechanical Engineering",
      "Electrical Engineering",
      "Civil Engineering",
      "Manufacturing",
      "Robotics",
      "Aerospace",
    ],
  },
  {
    id: "media",
    title: "Media & Communications",
    icon: Camera,
    description: "Journalism, content creation, public relations",
    subcategories: ["Journalism", "Content Writing", "Public Relations", "Broadcasting", "Social Media", "Publishing"],
  },
  {
    id: "social",
    title: "Social Impact & NGO",
    icon: Heart,
    description: "Non-profit work, social entrepreneurship",
    subcategories: [
      "Non-profit Management",
      "Social Work",
      "Community Development",
      "Environmental Conservation",
      "Human Rights",
      "Policy Research",
    ],
  },
]

export function InterestsStep({ onDataChange }: InterestsStepProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([])

  const toggleInterest = (interestId: string) => {
    const newInterests = selectedInterests.includes(interestId)
      ? selectedInterests.filter((id) => id !== interestId)
      : [...selectedInterests, interestId]

    setSelectedInterests(newInterests)
    onDataChange({
      interests: newInterests,
      subcategories: selectedSubcategories,
    })
  }

  const toggleSubcategory = (subcategory: string) => {
    const newSubcategories = selectedSubcategories.includes(subcategory)
      ? selectedSubcategories.filter((sub) => sub !== subcategory)
      : [...selectedSubcategories, subcategory]

    setSelectedSubcategories(newSubcategories)
    onDataChange({
      interests: selectedInterests,
      subcategories: newSubcategories,
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">What Interests You?</h3>
        <p className="text-muted-foreground mb-6">
          Select the areas that genuinely interest you. This helps us recommend careers that align with your passions.
        </p>
      </div>

      {/* Selected Summary */}
      {(selectedInterests.length > 0 || selectedSubcategories.length > 0) && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base">Your Interests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedInterests.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Main Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedInterests.map((interestId) => {
                      const interest = interestCategories.find((cat) => cat.id === interestId)
                      return (
                        <Badge key={interestId} variant="default">
                          {interest?.title}
                        </Badge>
                      )
                    })}
                  </div>
                </div>
              )}
              {selectedSubcategories.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Specific Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSubcategories.map((sub) => (
                      <Badge key={sub} variant="secondary">
                        {sub}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Interest Categories */}
      <div className="grid md:grid-cols-2 gap-4">
        {interestCategories.map((category) => {
          const Icon = category.icon
          const isSelected = selectedInterests.includes(category.id)

          return (
            <Card
              key={category.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? "border-primary bg-primary/5" : "border-border/50"
              }`}
              onClick={() => toggleInterest(category.id)}
            >
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base">{category.title}</CardTitle>
                    <CardDescription className="text-sm">{category.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>

              {isSelected && (
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Specific areas:</p>
                    <div className="flex flex-wrap gap-2">
                      {category.subcategories.map((sub) => (
                        <Button
                          key={sub}
                          variant={selectedSubcategories.includes(sub) ? "default" : "outline"}
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleSubcategory(sub)
                          }}
                          className="text-xs h-7"
                        >
                          {sub}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
