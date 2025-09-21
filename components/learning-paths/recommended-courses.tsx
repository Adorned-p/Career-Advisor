"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, ExternalLink } from "lucide-react"

const recommendedCourses = [
  {
    title: "Advanced React Patterns",
    provider: "Tech Academy",
    rating: 4.8,
    students: 12500,
    duration: "6 weeks",
    price: "₹2,999",
    level: "Advanced",
    description: "Master advanced React patterns including render props, higher-order components, and hooks.",
    skills: ["React", "JavaScript", "Performance"],
  },
  {
    title: "Machine Learning with Python",
    provider: "DataLearn",
    rating: 4.9,
    students: 8900,
    duration: "10 weeks",
    price: "₹4,999",
    level: "Intermediate",
    description: "Comprehensive course covering ML algorithms, data preprocessing, and model evaluation.",
    skills: ["Python", "Machine Learning", "Data Science"],
  },
  {
    title: "UI/UX Design Masterclass",
    provider: "Design Pro",
    rating: 4.7,
    students: 15200,
    duration: "8 weeks",
    price: "₹3,499",
    level: "Beginner",
    description: "Learn design principles, user research, prototyping, and create a professional portfolio.",
    skills: ["Figma", "Design Systems", "User Research"],
  },
  {
    title: "AWS Cloud Practitioner",
    provider: "CloudMaster",
    rating: 4.6,
    students: 6700,
    duration: "4 weeks",
    price: "₹3,999",
    level: "Beginner",
    description: "Get started with AWS cloud services and prepare for the Cloud Practitioner certification.",
    skills: ["AWS", "Cloud Computing", "DevOps"],
  },
]

export function RecommendedCourses() {
  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-800 border-green-200"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Advanced":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Recommended Courses</CardTitle>
        <CardDescription>Curated courses based on your career goals and skill gaps</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          {recommendedCourses.map((course, index) => (
            <div
              key={index}
              className="p-4 border border-border/50 rounded-lg hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground mb-1">{course.title}</h4>
                  <p className="text-sm text-muted-foreground">{course.provider}</p>
                </div>
                <Badge className={getLevelColor(course.level)} variant="outline">
                  {course.level}
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-4">{course.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-500" />
                  <span>{course.rating}</span>
                  <span className="text-muted-foreground">({course.students.toLocaleString()})</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-primary" />
                  <span className="text-muted-foreground">{course.duration}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {course.skills.map((skill, skillIndex) => (
                  <Badge key={skillIndex} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="font-semibold text-primary">{course.price}</span>
                <Button size="sm">
                  Enroll Now <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
