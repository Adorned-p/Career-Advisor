"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Target, BookOpen, Clock, Star, CheckCircle, Play, Award, Users, Lightbulb } from "lucide-react"
import Link from "next/link"
import { LearningPathCard } from "@/components/learning-paths/learning-path-card"
import { PathProgress } from "@/components/learning-paths/path-progress"
import { RecommendedCourses } from "@/components/learning-paths/recommended-courses"

// Mock data - in a real app, this would be generated based on user profile
const learningPaths = [
  {
    id: "frontend-dev",
    title: "Frontend Developer",
    description: "Master modern web development with React, TypeScript, and advanced frontend technologies",
    duration: "6-8 months",
    difficulty: "Intermediate",
    progress: 35,
    totalModules: 12,
    completedModules: 4,
    skills: ["React", "TypeScript", "CSS", "JavaScript", "Next.js"],
    modules: [
      {
        id: 1,
        title: "JavaScript Fundamentals",
        duration: "3 weeks",
        status: "completed",
        topics: ["ES6+", "Async/Await", "DOM Manipulation", "Event Handling"],
      },
      {
        id: 2,
        title: "React Basics",
        duration: "4 weeks",
        status: "completed",
        topics: ["Components", "Props", "State", "Event Handling"],
      },
      {
        id: 3,
        title: "Advanced React",
        duration: "4 weeks",
        status: "completed",
        topics: ["Hooks", "Context API", "Performance", "Testing"],
      },
      {
        id: 4,
        title: "TypeScript",
        duration: "3 weeks",
        status: "in-progress",
        topics: ["Types", "Interfaces", "Generics", "React + TypeScript"],
      },
      {
        id: 5,
        title: "CSS & Styling",
        duration: "3 weeks",
        status: "locked",
        topics: ["Flexbox", "Grid", "Responsive Design", "CSS-in-JS"],
      },
      {
        id: 6,
        title: "Next.js Framework",
        duration: "4 weeks",
        status: "locked",
        topics: ["SSR", "SSG", "API Routes", "Deployment"],
      },
    ],
    estimatedSalary: "₹8-15 LPA",
    jobDemand: "High",
  },
  {
    id: "data-science",
    title: "Data Scientist",
    description: "Learn data analysis, machine learning, and statistical modeling for data-driven insights",
    duration: "8-10 months",
    difficulty: "Advanced",
    progress: 15,
    totalModules: 15,
    completedModules: 2,
    skills: ["Python", "Machine Learning", "Statistics", "SQL", "Pandas"],
    modules: [
      {
        id: 1,
        title: "Python for Data Science",
        duration: "4 weeks",
        status: "completed",
        topics: ["NumPy", "Pandas", "Matplotlib", "Data Manipulation"],
      },
      {
        id: 2,
        title: "Statistics & Probability",
        duration: "3 weeks",
        status: "completed",
        topics: ["Descriptive Stats", "Probability", "Hypothesis Testing", "Distributions"],
      },
      {
        id: 3,
        title: "Data Visualization",
        duration: "3 weeks",
        status: "in-progress",
        topics: ["Matplotlib", "Seaborn", "Plotly", "Dashboard Creation"],
      },
    ],
    estimatedSalary: "₹12-25 LPA",
    jobDemand: "Very High",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Designer",
    description: "Create intuitive user experiences and beautiful interfaces for digital products",
    duration: "5-6 months",
    difficulty: "Beginner",
    progress: 0,
    totalModules: 10,
    completedModules: 0,
    skills: ["Figma", "Design Systems", "User Research", "Prototyping"],
    modules: [
      {
        id: 1,
        title: "Design Fundamentals",
        duration: "2 weeks",
        status: "locked",
        topics: ["Color Theory", "Typography", "Layout", "Visual Hierarchy"],
      },
      {
        id: 2,
        title: "User Research",
        duration: "3 weeks",
        status: "locked",
        topics: ["User Interviews", "Surveys", "Personas", "Journey Mapping"],
      },
    ],
    estimatedSalary: "₹6-12 LPA",
    jobDemand: "High",
  },
]

export default function LearningPathsPage() {
  const [selectedPath, setSelectedPath] = useState(learningPaths[0])
  const [filterBy, setFilterBy] = useState("all")

  const filteredPaths = learningPaths.filter((path) => {
    if (filterBy === "all") return true
    if (filterBy === "in-progress") return path.progress > 0 && path.progress < 100
    if (filterBy === "not-started") return path.progress === 0
    if (filterBy === "completed") return path.progress === 100
    return true
  })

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
          <h1 className="text-3xl font-bold text-foreground mb-2">Learning Paths</h1>
          <p className="text-muted-foreground">
            Personalized learning roadmaps designed to help you achieve your career goals efficiently.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-sm text-muted-foreground">Active Paths</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">6</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">45h</p>
                  <p className="text-sm text-muted-foreground">This Week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">12</p>
                  <p className="text-sm text-muted-foreground">Certificates</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="my-paths" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="my-paths">My Paths</TabsTrigger>
            <TabsTrigger value="explore">Explore</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="my-paths" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Your Learning Paths</h2>
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter paths" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Paths</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="not-started">Not Started</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Path List */}
              <div className="lg:col-span-1 space-y-4">
                {filteredPaths.map((path) => (
                  <LearningPathCard
                    key={path.id}
                    path={path}
                    isSelected={selectedPath.id === path.id}
                    onSelect={() => setSelectedPath(path)}
                  />
                ))}
              </div>

              {/* Path Details */}
              <div className="lg:col-span-2">
                <Card className="border-border/50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl">{selectedPath.title}</CardTitle>
                        <CardDescription className="text-base mt-2">{selectedPath.description}</CardDescription>
                      </div>
                      <Badge
                        className={
                          selectedPath.jobDemand === "Very High"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                        }
                      >
                        {selectedPath.jobDemand} Demand
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Path Info */}
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Duration</p>
                          <p className="font-medium">{selectedPath.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Difficulty</p>
                          <p className="font-medium">{selectedPath.difficulty}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Target className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Est. Salary</p>
                          <p className="font-medium">{selectedPath.estimatedSalary}</p>
                        </div>
                      </div>
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Overall Progress</span>
                        <span className="text-sm text-muted-foreground">
                          {selectedPath.completedModules}/{selectedPath.totalModules} modules
                        </span>
                      </div>
                      <Progress value={selectedPath.progress} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-1">{selectedPath.progress}% complete</p>
                    </div>

                    {/* Skills */}
                    <div>
                      <h4 className="font-medium mb-3">Skills You'll Learn</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedPath.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Modules */}
                    <div>
                      <h4 className="font-medium mb-4">Learning Modules</h4>
                      <div className="space-y-3">
                        {selectedPath.modules.map((module) => (
                          <div
                            key={module.id}
                            className={`p-4 border rounded-lg ${
                              module.status === "completed"
                                ? "border-green-200 bg-green-50"
                                : module.status === "in-progress"
                                  ? "border-primary/30 bg-primary/5"
                                  : "border-border/50 bg-muted/30"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                    module.status === "completed"
                                      ? "bg-green-500 text-white"
                                      : module.status === "in-progress"
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-muted text-muted-foreground"
                                  }`}
                                >
                                  {module.status === "completed" ? (
                                    <CheckCircle className="w-4 h-4" />
                                  ) : module.status === "in-progress" ? (
                                    <Play className="w-4 h-4" />
                                  ) : (
                                    <span className="text-sm font-medium">{module.id}</span>
                                  )}
                                </div>
                                <div>
                                  <h5 className="font-medium">{module.title}</h5>
                                  <p className="text-sm text-muted-foreground">{module.duration}</p>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant={module.status === "locked" ? "outline" : "default"}
                                disabled={module.status === "locked"}
                              >
                                {module.status === "completed"
                                  ? "Review"
                                  : module.status === "in-progress"
                                    ? "Continue"
                                    : module.status === "locked"
                                      ? "Locked"
                                      : "Start"}
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {module.topics.map((topic, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="explore" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Explore Learning Paths</h2>
              <Button>
                <Lightbulb className="w-4 h-4 mr-2" />
                Get AI Recommendations
              </Button>
            </div>

            <RecommendedCourses />

            {/* Popular Paths */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2 text-primary" />
                  Popular Learning Paths
                </CardTitle>
                <CardDescription>Most enrolled paths by other students</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Full Stack Development",
                      students: 15420,
                      rating: 4.8,
                      duration: "10-12 months",
                      level: "Intermediate",
                    },
                    {
                      title: "Cloud Computing (AWS)",
                      students: 8930,
                      rating: 4.7,
                      duration: "6-8 months",
                      level: "Advanced",
                    },
                    {
                      title: "Mobile App Development",
                      students: 12150,
                      rating: 4.6,
                      duration: "8-10 months",
                      level: "Intermediate",
                    },
                    {
                      title: "Cybersecurity Specialist",
                      students: 6780,
                      rating: 4.9,
                      duration: "12-15 months",
                      level: "Advanced",
                    },
                    {
                      title: "Digital Marketing",
                      students: 9540,
                      rating: 4.5,
                      duration: "4-6 months",
                      level: "Beginner",
                    },
                    {
                      title: "Product Management",
                      students: 7320,
                      rating: 4.7,
                      duration: "6-8 months",
                      level: "Intermediate",
                    },
                  ].map((path, index) => (
                    <div
                      key={index}
                      className="p-4 border border-border/50 rounded-lg hover:border-primary/50 transition-colors"
                    >
                      <h4 className="font-medium text-foreground mb-2">{path.title}</h4>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span>{path.students.toLocaleString()} students</span>
                          <div className="flex items-center">
                            <Star className="w-3 h-3 text-yellow-500 mr-1" />
                            <span>{path.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>{path.duration}</span>
                          <Badge variant="outline" className="text-xs">
                            {path.level}
                          </Badge>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-3 bg-transparent" variant="outline">
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <PathProgress paths={learningPaths} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
