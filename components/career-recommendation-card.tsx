"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { DollarSign, TrendingUp, ArrowRight } from "lucide-react"

interface CareerRecommendationCardProps {
  title: string
  description: string
  matchScore: number
  salaryRange: {
    min: number
    max: number
  }
  industryDemand: "High" | "Medium" | "Low"
  keySkills: string[]
  onViewDetails: () => void
}

export function CareerRecommendationCard({
  title,
  description,
  matchScore,
  salaryRange,
  industryDemand,
  keySkills,
  onViewDetails,
}: CareerRecommendationCardProps) {
  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "High":
        return "bg-green-100 text-green-800 border-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Low":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card className="border-border/50 hover:border-primary/50 transition-all hover:shadow-md">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          <Badge variant="secondary">{matchScore}% match</Badge>
        </div>
        <Progress value={matchScore} className="h-2" />
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-primary" />
            <span className="font-medium">
              ₹{salaryRange.min}-{salaryRange.max} LPA
            </span>
          </div>
          <Badge className={getDemandColor(industryDemand)} variant="outline">
            <TrendingUp className="w-3 h-3 mr-1" />
            {industryDemand} Demand
          </Badge>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Key Skills:</p>
          <div className="flex flex-wrap gap-1">
            {keySkills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
            {keySkills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{keySkills.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <Button onClick={onViewDetails} className="w-full bg-transparent" variant="outline">
          View Details <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}
