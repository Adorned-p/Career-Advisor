"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

export function SalaryTrendsChart() {
  const salaryData = [
    { role: "Software Engineer", current: 12, previous: 10, growth: 20 },
    { role: "Data Scientist", current: 18, previous: 15, growth: 20 },
    { role: "Product Manager", current: 22, previous: 20, growth: 10 },
    { role: "DevOps Engineer", current: 16, previous: 13, growth: 23 },
    { role: "UI/UX Designer", current: 10, previous: 8, growth: 25 },
  ]

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-primary" />
          Salary Trends
        </CardTitle>
        <CardDescription>Average salary changes over the past year</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {salaryData.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{item.role}</span>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-muted-foreground">
                    ₹{item.previous}L → ₹{item.current}L
                  </span>
                  <span className="text-sm font-medium text-green-600">+{item.growth}%</span>
                </div>
              </div>
              <div className="relative">
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(item.current / 25) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>₹0L</span>
                  <span>₹25L</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
