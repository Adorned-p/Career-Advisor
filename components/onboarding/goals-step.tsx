"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Target, Clock, DollarSign, MapPin, Users, Briefcase } from "lucide-react"

interface GoalsStepProps {
  onDataChange: (data: any) => void
}

const timeframes = [
  { id: "immediate", label: "0-6 months", description: "Looking for immediate opportunities" },
  { id: "short", label: "6 months - 2 years", description: "Planning for near-term goals" },
  { id: "medium", label: "2-5 years", description: "Medium-term career planning" },
  { id: "long", label: "5+ years", description: "Long-term vision and aspirations" },
]

const priorities = [
  { id: "salary", label: "High Salary", icon: DollarSign, description: "Financial growth and stability" },
  { id: "growth", label: "Career Growth", icon: Target, description: "Advancement opportunities" },
  { id: "balance", label: "Work-Life Balance", icon: Clock, description: "Flexible schedule and personal time" },
  { id: "impact", label: "Social Impact", icon: Users, description: "Making a difference in society" },
  { id: "location", label: "Location Flexibility", icon: MapPin, description: "Remote work or preferred location" },
  { id: "stability", label: "Job Security", icon: Briefcase, description: "Stable and secure employment" },
]

const salaryRanges = [
  { id: "entry", label: "₹3-6 LPA", description: "Entry level positions" },
  { id: "mid", label: "₹6-12 LPA", description: "Mid-level positions" },
  { id: "senior", label: "₹12-25 LPA", description: "Senior positions" },
  { id: "executive", label: "₹25+ LPA", description: "Executive/Leadership roles" },
]

export function GoalsStep({ onDataChange }: GoalsStepProps) {
  const [timeframe, setTimeframe] = useState("")
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([])
  const [salaryExpectation, setSalaryExpectation] = useState("")
  const [careerVision, setCareerVision] = useState("")

  const updateData = (updates: any) => {
    const data = {
      timeframe,
      priorities: selectedPriorities,
      salaryExpectation,
      careerVision,
      ...updates,
    }
    onDataChange({ goals: data })
  }

  const togglePriority = (priorityId: string) => {
    const newPriorities = selectedPriorities.includes(priorityId)
      ? selectedPriorities.filter((id) => id !== priorityId)
      : [...selectedPriorities, priorityId]

    setSelectedPriorities(newPriorities)
    updateData({ priorities: newPriorities })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Define Your Career Goals</h3>
        <p className="text-muted-foreground mb-6">
          Help us understand your career aspirations and what matters most to you in your professional journey.
        </p>
      </div>

      {/* Career Timeline */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center">
            <Clock className="w-5 h-5 mr-2 text-primary" />
            Career Timeline
          </CardTitle>
          <CardDescription>When are you looking to make your next career move?</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={timeframe}
            onValueChange={(value) => {
              setTimeframe(value)
              updateData({ timeframe: value })
            }}
          >
            <div className="grid md:grid-cols-2 gap-4">
              {timeframes.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.id} id={option.id} />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer">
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

      {/* Career Priorities */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center">
            <Target className="w-5 h-5 mr-2 text-primary" />
            Career Priorities
          </CardTitle>
          <CardDescription>What matters most to you in your career? (Select up to 3)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-3">
            {priorities.map((priority) => {
              const Icon = priority.icon
              const isSelected = selectedPriorities.includes(priority.id)
              const canSelect = selectedPriorities.length < 3 || isSelected

              return (
                <Button
                  key={priority.id}
                  variant={isSelected ? "default" : "outline"}
                  className={`h-auto p-4 justify-start ${!canSelect ? "opacity-50 cursor-not-allowed" : ""}`}
                  onClick={() => canSelect && togglePriority(priority.id)}
                  disabled={!canSelect}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">{priority.label}</p>
                    <p className="text-sm opacity-80">{priority.description}</p>
                  </div>
                </Button>
              )
            })}
          </div>
          {selectedPriorities.length > 0 && (
            <div className="mt-4 p-3 bg-primary/5 rounded-lg">
              <p className="text-sm font-medium mb-2">Your Priorities:</p>
              <div className="flex flex-wrap gap-2">
                {selectedPriorities.map((priorityId) => {
                  const priority = priorities.find((p) => p.id === priorityId)
                  return (
                    <Badge key={priorityId} variant="default">
                      {priority?.label}
                    </Badge>
                  )
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Salary Expectations */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center">
            <DollarSign className="w-5 h-5 mr-2 text-primary" />
            Salary Expectations
          </CardTitle>
          <CardDescription>What salary range are you targeting?</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={salaryExpectation}
            onValueChange={(value) => {
              setSalaryExpectation(value)
              updateData({ salaryExpectation: value })
            }}
          >
            <div className="grid md:grid-cols-2 gap-4">
              {salaryRanges.map((range) => (
                <div key={range.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={range.id} id={range.id} />
                  <Label htmlFor={range.id} className="flex-1 cursor-pointer">
                    <div>
                      <p className="font-medium">{range.label}</p>
                      <p className="text-sm text-muted-foreground">{range.description}</p>
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Career Vision */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base">Career Vision</CardTitle>
          <CardDescription>
            Describe your ideal career or any specific goals you have in mind (optional)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="e.g., I want to become a product manager at a tech startup, or I'm interested in sustainable technology solutions..."
            value={careerVision}
            onChange={(e) => {
              setCareerVision(e.target.value)
              updateData({ careerVision: e.target.value })
            }}
            className="min-h-[100px]"
          />
        </CardContent>
      </Card>
    </div>
  )
}
