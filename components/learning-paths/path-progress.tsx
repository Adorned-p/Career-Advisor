"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, TrendingUp, Award } from "lucide-react"

interface LearningPath {
  id: string
  title: string
  progress: number
  totalModules: number
  completedModules: number
  duration: string
}

interface PathProgressProps {
  paths: LearningPath[]
}

export function PathProgress({ paths }: PathProgressProps) {
  const totalProgress = paths.reduce((sum, path) => sum + path.progress, 0) / paths.length
  const totalCompleted = paths.reduce((sum, path) => sum + path.completedModules, 0)
  const totalModules = paths.reduce((sum, path) => sum + path.totalModules, 0)

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-primary" />
            Overall Learning Progress
          </CardTitle>
          <CardDescription>Your progress across all learning paths</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Progress</span>
                <span className="font-medium">{Math.round(totalProgress)}%</span>
              </div>
              <Progress value={totalProgress} className="h-3" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Modules Completed</span>
                <span className="font-medium">
                  {totalCompleted}/{totalModules}
                </span>
              </div>
              <Progress value={(totalCompleted / totalModules) * 100} className="h-3" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Paths</span>
                <span className="font-medium">{paths.filter((p) => p.progress > 0 && p.progress < 100).length}</span>
              </div>
              <div className="flex space-x-1">
                {paths.map((path, index) => (
                  <div key={index} className={`h-3 flex-1 rounded ${path.progress > 0 ? "bg-primary" : "bg-muted"}`} />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Path Progress */}
      <div className="grid md:grid-cols-2 gap-6">
        {paths.map((path) => (
          <Card key={path.id} className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{path.title}</CardTitle>
                <Badge variant="secondary">{path.progress}%</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={path.progress} className="h-2" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-medium">{path.duration}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-muted-foreground">Completed</p>
                    <p className="font-medium">
                      {path.completedModules}/{path.totalModules} modules
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly Activity */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary" />
            This Week's Activity
          </CardTitle>
          <CardDescription>Your learning activity over the past 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { day: "Monday", hours: 2.5, modules: 1 },
              { day: "Tuesday", hours: 1.5, modules: 0 },
              { day: "Wednesday", hours: 3.0, modules: 2 },
              { day: "Thursday", hours: 0, modules: 0 },
              { day: "Friday", hours: 2.0, modules: 1 },
              { day: "Saturday", hours: 4.0, modules: 2 },
              { day: "Sunday", hours: 1.0, modules: 0 },
            ].map((day, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-20 text-sm font-medium">{day.day}</span>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{day.hours}h</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">{day.modules} modules</span>
                  <div className="w-20 bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(day.hours / 4) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
