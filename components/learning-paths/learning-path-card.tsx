"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Target } from "lucide-react"

interface LearningPath {
  id: string
  title: string
  description: string
  duration: string
  difficulty: string
  progress: number
  totalModules: number
  completedModules: number
  skills: string[]
  estimatedSalary: string
  jobDemand: string
}

interface LearningPathCardProps {
  path: LearningPath
  isSelected: boolean
  onSelect: () => void
}

export function LearningPathCard({ path, isSelected, onSelect }: LearningPathCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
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
    <Card
      className={`cursor-pointer transition-all hover:shadow-md ${
        isSelected ? "border-primary bg-primary/5" : "border-border/50"
      }`}
      onClick={onSelect}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{path.title}</CardTitle>
          <Badge className={getDifficultyColor(path.difficulty)} variant="outline">
            {path.difficulty}
          </Badge>
        </div>
        <CardDescription className="text-sm">{path.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">
              {path.completedModules}/{path.totalModules} modules
            </span>
          </div>
          <Progress value={path.progress} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-primary" />
            <span className="text-muted-foreground">{path.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Target className="w-3 h-3 text-primary" />
            <span className="text-muted-foreground">{path.estimatedSalary}</span>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-1">
            {path.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
            {path.skills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{path.skills.length - 3}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
