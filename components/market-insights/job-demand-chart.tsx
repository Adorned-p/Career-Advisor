"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

export function JobDemandChart() {
  const demandData = [
    { month: "Jan", jobs: 85000 },
    { month: "Feb", jobs: 92000 },
    { month: "Mar", jobs: 88000 },
    { month: "Apr", jobs: 95000 },
    { month: "May", jobs: 102000 },
    { month: "Jun", jobs: 108000 },
  ]

  const maxJobs = Math.max(...demandData.map((d) => d.jobs))

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-primary" />
          Job Posting Trends
        </CardTitle>
        <CardDescription>Monthly job postings in the tech sector</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end space-x-2 h-40">
            {demandData.map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-primary rounded-t transition-all duration-300 hover:bg-primary/80"
                  style={{ height: `${(item.jobs / maxJobs) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground mt-2">{item.month}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Job postings have increased by 27% over the last 6 months</span>
            <span className="font-medium text-green-600">+27%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
