"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Briefcase } from "lucide-react"

interface Skill {
  skill: string
  demand: number
  growth: number
  jobs: number
}

interface SkillDemandChartProps {
  skills: Skill[]
}

export function SkillDemandChart({ skills }: SkillDemandChartProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-primary" />
          In-Demand Skills
        </CardTitle>
        <CardDescription>Skills with highest market demand and growth potential</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-4 border border-border/50 rounded-lg hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-foreground">{skill.skill}</h4>
                <Badge className="bg-primary/10 text-primary border-primary/20">{skill.demand}% demand</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Market Demand</span>
                  <span className="font-medium">{skill.demand}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${skill.demand}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <Briefcase className="w-3 h-3 mr-1" />
                    {skill.jobs.toLocaleString()} jobs
                  </div>
                  <div className="flex items-center text-green-600">
                    <TrendingUp className="w-3 h-3 mr-1" />+{skill.growth}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
