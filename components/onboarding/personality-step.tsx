"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, User, Lightbulb, CheckSquare, MessageCircle, Target } from "lucide-react"

interface PersonalityStepProps {
  onDataChange: (data: any) => void
}

const personalityQuestions = [
  {
    id: "workStyle",
    title: "Work Style Preference",
    icon: Users,
    question: "How do you prefer to work?",
    options: [
      { id: "team", label: "In a team", description: "Collaborative environment with others" },
      { id: "independent", label: "Independently", description: "Self-directed with minimal supervision" },
      { id: "mixed", label: "Mix of both", description: "Balance of collaboration and independent work" },
    ],
  },
  {
    id: "problemSolving",
    title: "Problem Solving Approach",
    icon: Lightbulb,
    question: "How do you approach complex problems?",
    options: [
      { id: "analytical", label: "Analytical & Systematic", description: "Break down problems step by step" },
      { id: "creative", label: "Creative & Intuitive", description: "Think outside the box for solutions" },
      { id: "collaborative", label: "Collaborative", description: "Work with others to find solutions" },
    ],
  },
  {
    id: "communication",
    title: "Communication Style",
    icon: MessageCircle,
    question: "How do you prefer to communicate?",
    options: [
      { id: "verbal", label: "Verbal Communication", description: "Face-to-face meetings and calls" },
      { id: "written", label: "Written Communication", description: "Emails, documents, and reports" },
      { id: "visual", label: "Visual Communication", description: "Charts, diagrams, and presentations" },
    ],
  },
  {
    id: "workEnvironment",
    title: "Work Environment",
    icon: Target,
    question: "What work environment energizes you?",
    options: [
      { id: "structured", label: "Structured & Organized", description: "Clear processes and procedures" },
      { id: "flexible", label: "Flexible & Dynamic", description: "Adaptable and changing environment" },
      { id: "innovative", label: "Innovative & Creative", description: "Cutting-edge and experimental" },
    ],
  },
  {
    id: "leadership",
    title: "Leadership Style",
    icon: User,
    question: "How do you see yourself in leadership roles?",
    options: [
      { id: "natural", label: "Natural Leader", description: "Comfortable taking charge and guiding others" },
      {
        id: "supportive",
        label: "Supportive Team Member",
        description: "Prefer to support and contribute to team success",
      },
      { id: "situational", label: "Situational Leader", description: "Lead when needed, follow when appropriate" },
    ],
  },
  {
    id: "motivation",
    title: "Primary Motivation",
    icon: CheckSquare,
    question: "What motivates you most at work?",
    options: [
      {
        id: "achievement",
        label: "Achievement & Recognition",
        description: "Accomplishing goals and being recognized",
      },
      { id: "learning", label: "Learning & Growth", description: "Continuous development and new challenges" },
      { id: "impact", label: "Impact & Purpose", description: "Making a meaningful difference" },
    ],
  },
]

export function PersonalityStep({ onDataChange }: PersonalityStepProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const progress = (Object.keys(answers).length / personalityQuestions.length) * 100

  const handleAnswer = (questionId: string, answerId: string) => {
    const newAnswers = { ...answers, [questionId]: answerId }
    setAnswers(newAnswers)
    onDataChange({ personality: newAnswers })
  }

  const getPersonalityInsights = () => {
    const insights = []

    if (answers.workStyle === "team") insights.push("Team Player")
    if (answers.workStyle === "independent") insights.push("Self-Starter")
    if (answers.problemSolving === "analytical") insights.push("Analytical Thinker")
    if (answers.problemSolving === "creative") insights.push("Creative Problem Solver")
    if (answers.communication === "verbal") insights.push("Strong Communicator")
    if (answers.leadership === "natural") insights.push("Natural Leader")
    if (answers.motivation === "learning") insights.push("Growth Oriented")
    if (answers.motivation === "impact") insights.push("Purpose Driven")

    return insights
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Personality & Work Style Assessment</h3>
        <p className="text-muted-foreground mb-4">
          Understanding your personality helps us recommend careers that match your natural work style and preferences.
        </p>
        <div className="flex items-center space-x-4 mb-6">
          <Progress value={progress} className="flex-1" />
          <span className="text-sm text-muted-foreground">
            {Object.keys(answers).length} of {personalityQuestions.length} completed
          </span>
        </div>
      </div>

      {/* Personality Insights */}
      {Object.keys(answers).length > 0 && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base">Your Personality Traits</CardTitle>
            <CardDescription>Based on your responses so far</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {getPersonalityInsights().map((insight) => (
                <Badge key={insight} variant="default">
                  {insight}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Questions */}
      <div className="space-y-6">
        {personalityQuestions.map((question) => {
          const Icon = question.icon
          const isAnswered = answers[question.id]

          return (
            <Card
              key={question.id}
              className={`border-border/50 ${isAnswered ? "border-primary/30 bg-primary/5" : ""}`}
            >
              <CardHeader>
                <CardTitle className="text-base flex items-center">
                  <Icon className="w-5 h-5 mr-2 text-primary" />
                  {question.title}
                </CardTitle>
                <CardDescription>{question.question}</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[question.id] || ""}
                  onValueChange={(value) => handleAnswer(question.id, value)}
                >
                  <div className="space-y-3">
                    {question.options.map((option) => (
                      <div key={option.id} className="flex items-center space-x-3">
                        <RadioGroupItem value={option.id} id={`${question.id}-${option.id}`} />
                        <Label htmlFor={`${question.id}-${option.id}`} className="flex-1 cursor-pointer">
                          <div>
                            <p className="font-medium">{option.label}</p>
                            <p className="text-sm text-muted-foreground">{option.description}</p>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Completion Message */}
      {Object.keys(answers).length === personalityQuestions.length && (
        <Card className="border-primary bg-primary/10">
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckSquare className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Assessment Complete!</h3>
              <p className="text-muted-foreground">
                Great job! You've completed the personality assessment. Click "Complete Assessment" to see your
                personalized career recommendations.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
