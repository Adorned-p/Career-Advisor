"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, X } from "lucide-react"

interface SkillsStepProps {
  onDataChange: (data: any) => void
}

const predefinedSkills = [
  { category: "Technical", skills: ["JavaScript", "Python", "Java", "React", "Node.js", "SQL", "HTML/CSS", "Git"] },
  { category: "Design", skills: ["UI/UX Design", "Graphic Design", "Figma", "Adobe Creative Suite", "Prototyping"] },
  {
    category: "Business",
    skills: ["Project Management", "Data Analysis", "Marketing", "Sales", "Finance", "Strategy"],
  },
  {
    category: "Communication",
    skills: ["Public Speaking", "Writing", "Team Leadership", "Negotiation", "Presentation"],
  },
]

export function SkillsStep({ onDataChange }: SkillsStepProps) {
  const [selectedSkills, setSelectedSkills] = useState<Record<string, number>>({})
  const [customSkill, setCustomSkill] = useState("")

  const handleSkillRating = (skill: string, rating: number[]) => {
    const newSkills = { ...selectedSkills, [skill]: rating[0] }
    setSelectedSkills(newSkills)
    onDataChange({ skills: newSkills })
  }

  const addCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills[customSkill]) {
      const newSkills = { ...selectedSkills, [customSkill]: 3 }
      setSelectedSkills(newSkills)
      onDataChange({ skills: newSkills })
      setCustomSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    const newSkills = { ...selectedSkills }
    delete newSkills[skill]
    setSelectedSkills(newSkills)
    onDataChange({ skills: newSkills })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Rate Your Skills</h3>
        <p className="text-muted-foreground mb-6">
          Select skills you have and rate your proficiency level from 1 (Beginner) to 5 (Expert)
        </p>
      </div>

      {/* Selected Skills */}
      {Object.keys(selectedSkills).length > 0 && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base">Your Selected Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(selectedSkills).map(([skill, rating]) => (
                <div key={skill} className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <div className="flex items-center space-x-3 flex-1">
                    <Badge variant="secondary">{skill}</Badge>
                    <div className="flex-1 max-w-xs">
                      <Slider
                        value={[rating]}
                        onValueChange={(value) => handleSkillRating(skill, value)}
                        max={5}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-16">Level {rating}/5</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSkill(skill)}
                    className="text-destructive hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Predefined Skills */}
      <div className="space-y-6">
        {predefinedSkills.map((category) => (
          <Card key={category.category} className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base">{category.category} Skills</CardTitle>
              <CardDescription>Click on skills you have experience with</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Button
                    key={skill}
                    variant={selectedSkills[skill] ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      if (selectedSkills[skill]) {
                        removeSkill(skill)
                      } else {
                        handleSkillRating(skill, [3])
                      }
                    }}
                    className="text-sm"
                  >
                    {skill}
                    {selectedSkills[skill] && <span className="ml-1">({selectedSkills[skill]})</span>}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Custom Skill */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base">Add Custom Skill</CardTitle>
          <CardDescription>Don't see a skill you have? Add it here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2">
            <div className="flex-1">
              <Label htmlFor="customSkill" className="sr-only">
                Custom Skill
              </Label>
              <Input
                id="customSkill"
                placeholder="Enter a skill..."
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addCustomSkill()}
              />
            </div>
            <Button onClick={addCustomSkill} disabled={!customSkill.trim()}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
