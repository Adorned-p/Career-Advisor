"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, BookOpen, Target, Star, TrendingUp } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "assessment",
    title: "Completed Skills Assessment",
    description: "Updated JavaScript and React skill levels",
    time: "2 hours ago",
    icon: Target,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    id: 2,
    type: "recommendation",
    title: "New Career Match Found",
    description: "Frontend Developer - 92% match",
    time: "1 day ago",
    icon: Star,
    color: "text-amber-600",
    bgColor: "bg-amber-100",
  },
  {
    id: 3,
    type: "learning",
    title: "Started React Course",
    description: "Advanced React Patterns and Hooks",
    time: "2 days ago",
    icon: BookOpen,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    id: 4,
    type: "progress",
    title: "Skill Level Increased",
    description: "JavaScript: Level 3 → Level 4",
    time: "3 days ago",
    icon: TrendingUp,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
]

export function RecentActivity() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-base flex items-center">
          <Clock className="w-5 h-5 mr-2 text-primary" />
          Recent Activity
        </CardTitle>
        <CardDescription>Your latest actions and achievements</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`w-8 h-8 ${activity.bgColor} rounded-full flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
