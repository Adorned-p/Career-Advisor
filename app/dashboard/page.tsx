"use client"

export const dynamic = "force-dynamic"

import { useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts"
import { motion } from "framer-motion"

const progressData = [
  { month: "Jan", skills: 20 },
  { month: "Feb", skills: 35 },
  { month: "Mar", skills: 50 },
  { month: "Apr", skills: 70 },
]

export default function Dashboard() {
  const sessionData = useSession()
  const session = sessionData?.data
  const status = sessionData?.status
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login")
    }
  }, [status, router])

  if (status === "loading") return <p>Loading...</p>
  if (status === "unauthenticated") return null

  return (
    <div className="p-6 grid gap-6 md:grid-cols-2">
      <motion.h1 
        className="text-2xl font-bold col-span-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Welcome back, {session?.user?.email} 👋
      </motion.h1>

      {/* Career Suggestions */}
      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-2">Career Suggestions</h2>
          <ul className="space-y-2 text-sm">
            <li>🚀 Frontend Developer → Learn React, Tailwind</li>
            <li>💻 Backend Developer → Learn Node.js, Databases</li>
            <li>🤖 AI/ML Engineer → Python, TensorFlow</li>
          </ul>
        </CardContent>
      </Card>

      {/* Progress Chart */}
      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-2">Your Skill Progress</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="skills" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Courses */}
      <Card className="rounded-2xl shadow-md col-span-2">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-2">Recommended Courses</h2>
          <div className="flex gap-4 flex-wrap">
            <Button>React Mastery</Button>
            <Button>Node.js APIs</Button>
            <Button>Data Science Basics</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
