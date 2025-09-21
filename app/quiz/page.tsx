"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function QuizPage() {
  const [answer, setAnswer] = useState("")
  const router = useRouter()

  const handleSubmit = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="w-full max-w-lg rounded-2xl shadow-lg">
        <CardContent className="p-6">
          <h1 className="text-xl font-bold mb-4">Quick Career Quiz 🎯</h1>
          <p className="mb-4 text-muted-foreground">Answer a quick question to get your career suggestion!</p>

          <div className="space-y-2">
            <label className="block font-medium">Which excites you the most?</label>
            <select
              className="w-full border rounded-md p-2"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            >
              <option value="">Select one</option>
              <option value="webdev">Building websites</option>
              <option value="ai">Working with AI</option>
              <option value="business">Running businesses</option>
              <option value="design">Designing user interfaces</option>
            </select>
          </div>

          <Button onClick={handleSubmit} className="mt-6 w-full">
            See My Recommendation 🚀
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
