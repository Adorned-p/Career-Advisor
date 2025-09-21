"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Building, DollarSign, TrendingUp } from "lucide-react"

interface City {
  name: string
  jobCount: number
  avgSalary: string
  growth: number
  topCompanies: string[]
  costOfLiving: string
}

interface CityInsightsProps {
  cities: City[]
}

export function CityInsights({ cities }: CityInsightsProps) {
  const getCostColor = (cost: string) => {
    switch (cost) {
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
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-primary" />
            Top Tech Cities in India
          </CardTitle>
          <CardDescription>Job opportunities and market insights by city</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {cities.map((city, index) => (
          <Card key={index} className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{city.name}</CardTitle>
                <Badge className={getCostColor(city.costOfLiving)} variant="outline">
                  {city.costOfLiving} CoL
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Building className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Active Jobs</p>
                    <p className="font-medium">{city.jobCount.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Salary</p>
                    <p className="font-medium">{city.avgSalary}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Job Growth</span>
                <div className="flex items-center text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="font-medium">{city.growth}%</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">Top Companies</p>
                <div className="flex flex-wrap gap-1">
                  {city.topCompanies.map((company, companyIndex) => (
                    <Badge key={companyIndex} variant="outline" className="text-xs">
                      {company}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
