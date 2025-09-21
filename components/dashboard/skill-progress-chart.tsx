"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

interface Skill {
  name: string
  level: number
  progress: number
}

interface SkillProgressChartProps {
  skills: Skill[]
}

export function SkillProgressChart({ skills }: SkillProgressChartProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-base flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-primary" />
          Skills Overview
        </CardTitle>
        <CardDescription>Your top skills and proficiency levels</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {skills.map((skill, index) => (
            <div key={index} className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className="text-xs text-muted-foreground">Level {skill.level}/5</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${skill.progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Beginner</span>
                <span>Expert</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
