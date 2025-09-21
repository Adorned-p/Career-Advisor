"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Target, TrendingUp, TrendingDown, DollarSign, Users, Building, ArrowUp, ArrowDown } from "lucide-react"
import Link from "next/link"
import { SalaryTrendsChart } from "@/components/market-insights/salary-trends-chart"
import { JobDemandChart } from "@/components/market-insights/job-demand-chart"
import { SkillDemandChart } from "@/components/market-insights/skill-demand-chart"
import { CityInsights } from "@/components/market-insights/city-insights"

// Mock data - in a real app, this would come from job market APIs
const marketData = {
  trending: {
    hotJobs: [
      { title: "AI/ML Engineer", growth: 45, demand: "Very High", avgSalary: "15-25 LPA" },
      { title: "Full Stack Developer", growth: 32, demand: "High", avgSalary: "8-18 LPA" },
      { title: "Data Scientist", growth: 28, demand: "High", avgSalary: "12-22 LPA" },
      { title: "DevOps Engineer", growth: 35, demand: "High", avgSalary: "10-20 LPA" },
      { title: "Product Manager", growth: 25, demand: "Medium", avgSalary: "15-30 LPA" },
    ],
    decliningJobs: [
      { title: "Manual Tester", growth: -15, demand: "Low", avgSalary: "4-8 LPA" },
      { title: "Data Entry Operator", growth: -25, demand: "Very Low", avgSalary: "2-4 LPA" },
      { title: "Traditional Marketing", growth: -10, demand: "Low", avgSalary: "3-6 LPA" },
    ],
  },
  skills: {
    inDemand: [
      { skill: "React", demand: 92, growth: 15, jobs: 12500 },
      { skill: "Python", demand: 88, growth: 22, jobs: 15200 },
      { skill: "AWS", demand: 85, growth: 28, jobs: 8900 },
      { skill: "Node.js", demand: 82, growth: 18, jobs: 9800 },
      { skill: "Machine Learning", demand: 78, growth: 35, jobs: 6700 },
      { skill: "Docker", demand: 75, growth: 25, jobs: 5400 },
    ],
  },
  cities: [
    {
      name: "Bangalore",
      jobCount: 45000,
      avgSalary: "12-18 LPA",
      growth: 15,
      topCompanies: ["Google", "Microsoft", "Amazon", "Flipkart"],
      costOfLiving: "High",
    },
    {
      name: "Hyderabad",
      jobCount: 28000,
      avgSalary: "10-16 LPA",
      growth: 22,
      topCompanies: ["Microsoft", "Google", "Facebook", "Amazon"],
      costOfLiving: "Medium",
    },
    {
      name: "Pune",
      jobCount: 32000,
      avgSalary: "9-15 LPA",
      growth: 18,
      topCompanies: ["TCS", "Infosys", "Wipro", "Persistent"],
      costOfLiving: "Medium",
    },
    {
      name: "Chennai",
      jobCount: 25000,
      avgSalary: "8-14 LPA",
      growth: 12,
      topCompanies: ["Zoho", "Freshworks", "PayPal", "Ford"],
      costOfLiving: "Medium",
    },
  ],
  industries: [
    { name: "Technology", growth: 25, jobs: 125000, avgSalary: "10-20 LPA" },
    { name: "Financial Services", growth: 18, jobs: 85000, avgSalary: "8-18 LPA" },
    { name: "Healthcare", growth: 22, jobs: 45000, avgSalary: "6-15 LPA" },
    { name: "E-commerce", growth: 30, jobs: 65000, avgSalary: "9-19 LPA" },
    { name: "Education", growth: 15, jobs: 35000, avgSalary: "5-12 LPA" },
  ],
}

export default function MarketInsightsPage() {
  const [selectedCity, setSelectedCity] = useState("all")
  const [selectedIndustry, setSelectedIndustry] = useState("all")
  const [timeframe, setTimeframe] = useState("6months")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">CareerAI</span>
          </div>
          <Button asChild>
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Job Market Insights</h1>
          <p className="text-muted-foreground">
            Stay informed about the latest trends, salary data, and opportunities in the Indian job market.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="bangalore">Bangalore</SelectItem>
              <SelectItem value="hyderabad">Hyderabad</SelectItem>
              <SelectItem value="pune">Pune</SelectItem>
              <SelectItem value="chennai">Chennai</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Industries</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="finance">Financial Services</SelectItem>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="ecommerce">E-commerce</SelectItem>
            </SelectContent>
          </Select>

          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Time Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
              <SelectItem value="2years">Last 2 Years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Market Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">25%</p>
                  <p className="text-sm text-muted-foreground">Job Growth</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Building className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">1.2M</p>
                  <p className="text-sm text-muted-foreground">Active Jobs</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">₹12L</p>
                  <p className="text-sm text-muted-foreground">Avg Salary</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">85%</p>
                  <p className="text-sm text-muted-foreground">Hiring Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="trending" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="salaries">Salaries</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="cities">Cities</TabsTrigger>
            <TabsTrigger value="industries">Industries</TabsTrigger>
          </TabsList>

          <TabsContent value="trending" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Hot Jobs */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
                    Fastest Growing Jobs
                  </CardTitle>
                  <CardDescription>Jobs with highest demand and growth rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {marketData.trending.hotJobs.map((job, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground">{job.title}</h4>
                          <p className="text-sm text-muted-foreground">{job.avgSalary}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge
                            variant="secondary"
                            className={
                              job.demand === "Very High"
                                ? "bg-green-100 text-green-800"
                                : job.demand === "High"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {job.demand}
                          </Badge>
                          <div className="flex items-center text-green-600">
                            <ArrowUp className="w-4 h-4 mr-1" />
                            <span className="text-sm font-medium">{job.growth}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Declining Jobs */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingDown className="w-5 h-5 mr-2 text-red-500" />
                    Declining Opportunities
                  </CardTitle>
                  <CardDescription>Jobs with decreasing demand</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {marketData.trending.decliningJobs.map((job, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground">{job.title}</h4>
                          <p className="text-sm text-muted-foreground">{job.avgSalary}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge
                            variant="secondary"
                            className={
                              job.demand === "Very Low" ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"
                            }
                          >
                            {job.demand}
                          </Badge>
                          <div className="flex items-center text-red-600">
                            <ArrowDown className="w-4 h-4 mr-1" />
                            <span className="text-sm font-medium">{Math.abs(job.growth)}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Job Demand Chart */}
            <JobDemandChart />
          </TabsContent>

          <TabsContent value="salaries" className="space-y-6">
            <SalaryTrendsChart />

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Salary by Experience</CardTitle>
                  <CardDescription>Average salaries across experience levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { level: "Entry Level (0-2 years)", salary: "₹3-8 LPA", growth: 12 },
                      { level: "Mid Level (2-5 years)", salary: "₹8-18 LPA", growth: 15 },
                      { level: "Senior Level (5-10 years)", salary: "₹18-35 LPA", growth: 18 },
                      { level: "Leadership (10+ years)", salary: "₹35-60 LPA", growth: 22 },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{item.level}</p>
                          <p className="text-sm text-muted-foreground">{item.salary}</p>
                        </div>
                        <div className="flex items-center text-green-600">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span className="text-sm">{item.growth}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Top Paying Skills</CardTitle>
                  <CardDescription>Skills that command the highest salaries</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { skill: "Machine Learning", salary: "₹15-30 LPA", premium: "+45%" },
                      { skill: "Cloud Architecture", salary: "₹18-35 LPA", premium: "+40%" },
                      { skill: "DevOps", salary: "₹12-25 LPA", premium: "+35%" },
                      { skill: "Data Science", salary: "₹10-22 LPA", premium: "+30%" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{item.skill}</p>
                          <p className="text-sm text-muted-foreground">{item.salary}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 border-green-200">{item.premium}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <SkillDemandChart skills={marketData.skills.inDemand} />

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Emerging Skills</CardTitle>
                  <CardDescription>Skills gaining rapid popularity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { skill: "Generative AI", growth: 150, jobs: 2500 },
                      { skill: "Blockchain", growth: 85, jobs: 1800 },
                      { skill: "Edge Computing", growth: 75, jobs: 1200 },
                      { skill: "Quantum Computing", growth: 65, jobs: 800 },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{item.skill}</p>
                          <p className="text-sm text-muted-foreground">{item.jobs} jobs available</p>
                        </div>
                        <div className="flex items-center text-green-600">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">{item.growth}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Skills by Industry</CardTitle>
                  <CardDescription>Most demanded skills per industry</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { industry: "Technology", skills: ["React", "Python", "AWS", "Docker"] },
                      { industry: "Finance", skills: ["Python", "SQL", "Tableau", "Risk Management"] },
                      { industry: "Healthcare", skills: ["Data Analysis", "Python", "Healthcare IT", "Compliance"] },
                      { industry: "E-commerce", skills: ["Digital Marketing", "Analytics", "UX Design", "SEO"] },
                    ].map((item, index) => (
                      <div key={index}>
                        <p className="font-medium text-foreground mb-2">{item.industry}</p>
                        <div className="flex flex-wrap gap-1">
                          {item.skills.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="cities" className="space-y-6">
            <CityInsights cities={marketData.cities} />
          </TabsContent>

          <TabsContent value="industries" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketData.industries.map((industry, index) => (
                <Card key={index} className="border-border/50">
                  <CardHeader>
                    <CardTitle className="text-base">{industry.name}</CardTitle>
                    <CardDescription>{industry.jobs.toLocaleString()} active jobs</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Growth Rate</span>
                        <div className="flex items-center text-green-600">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span className="font-medium">{industry.growth}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Avg Salary</span>
                        <span className="font-medium">{industry.avgSalary}</span>
                      </div>
                      <Button size="sm" variant="outline" className="w-full bg-transparent">
                        Explore Jobs
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
