"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Target, TrendingUp, DollarSign, ArrowRight, Star, GraduationCap, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

interface CareerRecommendation {
  title: string
  matchScore: number
  description: string
  keySkills: string[]
  salaryRange: {
    min: number
    max: number
  }
  growthProspects: string
  industryDemand: "High" | "Medium" | "Low"
  educationRequirements: string[]
  workEnvironment: string
  skillGaps: string[]
  nextSteps: string[]
  relatedCareers: string[]
}

interface OverallAnalysis {
  strengths: string[]
  developmentAreas: string[]
  careerPersonality: string
  recommendedFocus: string
}

interface RecommendationsData {
  recommendations: CareerRecommendation[]
  overallAnalysis: OverallAnalysis
}

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<RecommendationsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCareer, setSelectedCareer] = useState<CareerRecommendation | null>(null)

  useEffect(() => {
    generateRecommendations()
  }, [])

  const generateRecommendations = async () => {
    try {
      // In a real app, this would come from the user's assessment data
      const mockAssessmentData = {
        skills: {
          JavaScript: 4,
          Python: 3,
          React: 4,
          "Data Analysis": 3,
          "Project Management": 2,
          "UI/UX Design": 3,
        },
        interests: ["technology", "design", "business"],
        subcategories: ["Web Development", "UI/UX Design", "Data Science", "Entrepreneurship"],
        goals: {
          timeframe: "short",
          priorities: ["growth", "learning", "salary"],
          salaryExpectation: "mid",
          careerVision: "I want to work in tech and eventually start my own company",
        },
        personality: {
          workStyle: "mixed",
          problemSolving: "analytical",
          communication: "verbal",
          workEnvironment: "innovative",
          leadership: "situational",
          motivation: "learning",
        },
      }

      const response = await fetch("/api/career-recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(mockAssessmentData),
      })

      if (!response.ok) {
        throw new Error("Failed to generate recommendations")
      }

      const data = await response.json()
      setRecommendations(data)
      setSelectedCareer(data.recommendations[0])
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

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

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Analyzing Your Profile</h2>
          <p className="text-muted-foreground">Generating personalized career recommendations...</p>
        </div>
      </div>
    )
  }

  if (!recommendations) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Unable to Generate Recommendations</h2>
          <p className="text-muted-foreground mb-4">Please try again or contact support.</p>
          <Button onClick={generateRecommendations}>Retry</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">CareerAI</span>
          </div>
          <Button asChild>
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Career Recommendations</h1>
          <p className="text-muted-foreground">
            Based on your skills, interests, and career goals, here are personalized recommendations for your future.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recommendations List */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xl font-semibold mb-4">Top Matches</h2>
            {recommendations.recommendations.map((career, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedCareer?.title === career.title ? "border-primary bg-primary/5" : "border-border/50"
                }`}
                onClick={() => setSelectedCareer(career)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{career.title}</CardTitle>
                    <Badge variant="secondary">{career.matchScore}% match</Badge>
                  </div>
                  <Progress value={career.matchScore} className="h-2" />
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      ₹{career.salaryRange.min}-{career.salaryRange.max} LPA
                    </span>
                    <Badge className={getDemandColor(career.industryDemand)} variant="outline">
                      {career.industryDemand} Demand
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Career Details */}
          <div className="lg:col-span-2">
            {selectedCareer && (
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="requirements">Requirements</TabsTrigger>
                  <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-2xl">{selectedCareer.title}</CardTitle>
                        <div className="flex items-center space-x-2">
                          <Star className="w-5 h-5 text-primary" />
                          <span className="text-lg font-semibold">{selectedCareer.matchScore}% Match</span>
                        </div>
                      </div>
                      <CardDescription className="text-base">{selectedCareer.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3 flex items-center">
                            <DollarSign className="w-4 h-4 mr-2 text-primary" />
                            Salary Range
                          </h4>
                          <p className="text-2xl font-bold text-primary">
                            ₹{selectedCareer.salaryRange.min}-{selectedCareer.salaryRange.max} LPA
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-3 flex items-center">
                            <TrendingUp className="w-4 h-4 mr-2 text-primary" />
                            Industry Demand
                          </h4>
                          <Badge className={getDemandColor(selectedCareer.industryDemand)} variant="outline">
                            {selectedCareer.industryDemand} Demand
                          </Badge>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Growth Prospects</h4>
                        <p className="text-muted-foreground">{selectedCareer.growthProspects}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Work Environment</h4>
                        <p className="text-muted-foreground">{selectedCareer.workEnvironment}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Key Skills Required</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedCareer.keySkills.map((skill, index) => (
                            <Badge key={index} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="requirements" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base flex items-center">
                          <GraduationCap className="w-5 h-5 mr-2 text-primary" />
                          Education Requirements
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {selectedCareer.educationRequirements.map((req, index) => (
                            <li key={index} className="flex items-center">
                              <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base flex items-center">
                          <AlertCircle className="w-5 h-5 mr-2 text-amber-500" />
                          Skills to Develop
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {selectedCareer.skillGaps.map((skill, index) => (
                            <li key={index} className="flex items-center">
                              <ArrowRight className="w-4 h-4 mr-2 text-amber-500" />
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Related Career Paths</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareer.relatedCareers.map((career, index) => (
                          <Badge key={index} variant="outline">
                            {career}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="roadmap" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Target className="w-5 h-5 mr-2 text-primary" />
                        Your Action Plan
                      </CardTitle>
                      <CardDescription>Follow these steps to pursue a career in {selectedCareer.title}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedCareer.nextSteps.map((step, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <p className="text-foreground">{step}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="analysis" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base flex items-center">
                          <Star className="w-5 h-5 mr-2 text-green-500" />
                          Your Strengths
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {recommendations.overallAnalysis.strengths.map((strength, index) => (
                            <li key={index} className="flex items-center">
                              <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base flex items-center">
                          <TrendingUp className="w-5 h-5 mr-2 text-amber-500" />
                          Development Areas
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {recommendations.overallAnalysis.developmentAreas.map((area, index) => (
                            <li key={index} className="flex items-center">
                              <ArrowRight className="w-4 h-4 mr-2 text-amber-500" />
                              {area}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Career Personality</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{recommendations.overallAnalysis.careerPersonality}</p>
                      <div className="p-4 bg-primary/5 rounded-lg">
                        <h4 className="font-semibold mb-2">Recommended Focus</h4>
                        <p className="text-foreground">{recommendations.overallAnalysis.recommendedFocus}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
