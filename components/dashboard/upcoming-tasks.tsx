"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckSquare, Calendar, ArrowRight } from "lucide-react"

const tasks = [
  {
    id: 1,
    title: "Complete Portfolio Project",
    description: "Build a React e-commerce application",
    dueDate: "Nov 15, 2024",
    priority: "High",
    category: "Project",
    progress: 60,
  },
  {
    id: 2,
    title: "Apply to Frontend Positions",
    description: "Submit applications to 5 companies",
    dueDate: "Nov 20, 2024",
    priority: "Medium",
    category: "Job Search",
    progress: 20,
  },
  {
    id: 3,
    title: "Learn TypeScript",
    description: "Complete TypeScript fundamentals course",
    dueDate: "Dec 1, 2024",
    priority: "Medium",
    category: "Learning",
    progress: 0,
  },
  {
    id: 4,
    title: "Update LinkedIn Profile",
    description: "Add recent projects and skills",
    dueDate: "Nov 10, 2024",
    priority: "Low",
    category: "Profile",
    progress: 80,
  },
]

export function UpcomingTasks() {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800 border-red-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-base flex items-center">
          <CheckSquare className="w-5 h-5 mr-2 text-primary" />
          Upcoming Tasks
        </CardTitle>
        <CardDescription>Your action items and deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-3 border border-border/50 rounded-lg hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-foreground">{task.title}</h4>
                  <p className="text-xs text-muted-foreground">{task.description}</p>
                </div>
                <Badge className={getPriorityColor(task.priority)} variant="outline">
                  {task.priority}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <div className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {task.dueDate}
                </div>
                <span>{task.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1 mr-3">
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div
                      className="bg-primary h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{task.progress}%</span>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 bg-transparent" size="sm">
          View All Tasks <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}
