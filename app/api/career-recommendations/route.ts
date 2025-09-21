import { openai } from "@ai-sdk/openai"
import { generateObject } from "ai"
import { z } from "zod"

const careerRecommendationSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe("Career title or job role"),
      matchScore: z.number().min(0).max(100).describe("Percentage match score based on user profile"),
      description: z.string().describe("Brief description of the career"),
      keySkills: z.array(z.string()).describe("Key skills required for this career"),
      salaryRange: z.object({
        min: z.number().describe("Minimum salary in LPA"),
        max: z.number().describe("Maximum salary in LPA"),
      }),
      growthProspects: z.string().describe("Career growth and future prospects"),
      industryDemand: z.enum(["High", "Medium", "Low"]).describe("Current market demand"),
      educationRequirements: z.array(z.string()).describe("Educational qualifications needed"),
      workEnvironment: z.string().describe("Typical work environment and culture"),
      skillGaps: z.array(z.string()).describe("Skills the user needs to develop"),
      nextSteps: z.array(z.string()).describe("Actionable steps to pursue this career"),
      relatedCareers: z.array(z.string()).describe("Similar or related career paths"),
    }),
  ),
  overallAnalysis: z.object({
    strengths: z.array(z.string()).describe("User's key strengths based on assessment"),
    developmentAreas: z.array(z.string()).describe("Areas for improvement"),
    careerPersonality: z.string().describe("Career personality type based on assessment"),
    recommendedFocus: z.string().describe("Primary career focus recommendation"),
  }),
})

export async function POST(req: Request) {
  try {
    const assessmentData = await req.json()

    // Create a comprehensive prompt based on user assessment data
    const prompt = `
    You are an expert career counselor specializing in the Indian job market. Analyze the following student profile and provide personalized career recommendations.

    STUDENT PROFILE:
    
    Skills Assessment:
    ${Object.entries(assessmentData.skills || {})
      .map(([skill, level]) => `- ${skill}: Level ${level}/5`)
      .join("\n")}

    Interests:
    - Main Areas: ${assessmentData.interests?.join(", ") || "Not specified"}
    - Specific Areas: ${assessmentData.subcategories?.join(", ") || "Not specified"}

    Career Goals:
    - Timeline: ${assessmentData.goals?.timeframe || "Not specified"}
    - Priorities: ${assessmentData.goals?.priorities?.join(", ") || "Not specified"}
    - Salary Expectation: ${assessmentData.goals?.salaryExpectation || "Not specified"}
    - Career Vision: ${assessmentData.goals?.careerVision || "Not specified"}

    Personality & Work Style:
    ${Object.entries(assessmentData.personality || {})
      .map(([aspect, preference]) => `- ${aspect}: ${preference}`)
      .join("\n")}

    REQUIREMENTS:
    1. Provide 5-7 career recommendations ranked by match score
    2. Focus on careers relevant to the Indian job market
    3. Consider current industry trends and future growth
    4. Include realistic salary ranges in Indian context (LPA)
    5. Provide actionable next steps for each career
    6. Identify skill gaps and development opportunities
    7. Consider the user's personality and work style preferences

    Make recommendations specific, actionable, and tailored to Indian students and job market conditions.
    `

    const { object } = await generateObject({
      model: openai("gpt-4o"),
      schema: careerRecommendationSchema,
      prompt,
      maxTokens: 4000,
      temperature: 0.7,
    })

    return Response.json(object)
  } catch (error) {
    console.error("Error generating career recommendations:", error)
    return Response.json({ error: "Failed to generate career recommendations" }, { status: 500 })
  }
}
