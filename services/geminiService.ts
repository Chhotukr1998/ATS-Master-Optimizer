
import { GoogleGenAI, Type } from "@google/genai";
import { JobRole, AnalysisResult, FileData, JobPosting } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const analyzeResume = async (
  fileData: FileData,
  role: JobRole
): Promise<AnalysisResult> => {
  const systemInstruction = `
    You are an elite Technical Recruiter and Career Strategist. 
    Analyze the candidate's resume for the role of ${role}.
    
    Tasks:
    1. Score the resume (0-100) based on current ATS standards.
    2. Identify missing keywords for ${role} in the 2025 market.
    3. Categorize all detected skills into 'technical', 'tools', and 'softSkills'.
    4. Generate an ATS-optimized plain text resume.
    5. JOB MATCHING: Based on the candidate's detected skills, suggest 3-4 specific job titles (e.g., "Senior React Engineer", "Infrastructure Lead") and company types (e.g., "FinTech Startup", "FAANG", "Creative Agency"). 
    6. For each job, provide a match percentage, a brief reason for the match, and the specific skills from their CV that make them a fit.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: fileData.mimeType,
            data: fileData.base64,
          },
        },
        {
          text: `Analyze this resume for ${role}. Output a complete JSON response including the 'recommendedJobs' array.`,
        },
      ],
    },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          marketAlignment: { type: Type.STRING },
          missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
          industryTrends: { type: Type.ARRAY, items: { type: Type.STRING } },
          aiStudioPrompt: { type: Type.STRING },
          optimizedResume: { type: Type.STRING },
          extractedSkills: {
            type: Type.OBJECT,
            properties: {
              technical: { type: Type.ARRAY, items: { type: Type.STRING } },
              tools: { type: Type.ARRAY, items: { type: Type.STRING } },
              softSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["technical", "tools", "softSkills"],
          },
          recommendedJobs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                companyType: { type: Type.STRING },
                matchScore: { type: Type.NUMBER },
                reason: { type: Type.STRING },
                keySkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["title", "companyType", "matchScore", "reason", "keySkills"],
            },
          },
        },
        required: [
          "score", 
          "marketAlignment", 
          "missingKeywords", 
          "strengths", 
          "weaknesses", 
          "suggestedImprovements", 
          "industryTrends",
          "aiStudioPrompt",
          "optimizedResume",
          "extractedSkills",
          "recommendedJobs"
        ],
      },
    },
  });

  const resultText = response.text;
  if (!resultText) throw new Error("No analysis returned from AI.");
  
  return JSON.parse(resultText) as AnalysisResult;
};

export const searchJobs = async (keywords: string, location: string): Promise<JobPosting[]> => {
  const query = `Search for real, currently open job listings for "${keywords}" ${location ? `located in "${location}"` : 'globally'}. Focus on high-relevance matches. Return exactly 5 unique results in JSON format.`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: query,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Official job title" },
            company: { type: Type.STRING, description: "Company name" },
            location: { type: Type.STRING, description: "City, State or Remote" },
            description: { type: Type.STRING, description: "Brief 1-sentence job summary" },
            url: { type: Type.STRING, description: "Direct application or posting URL" },
            postedDate: { type: Type.STRING, description: "When the job was posted (e.g. '2 days ago')" }
          },
          required: ["title", "company", "location", "description", "url"]
        }
      }
    },
  });

  const text = response.text;
  if (!text || text.trim() === '' || text === '[]') return [];
  
  try {
    const jobs = JSON.parse(text);
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const chunks = groundingMetadata?.groundingChunks || [];
    
    // Enrich with grounding data if the model didn't provide URLs or dates
    return jobs.map((job: any, index: number) => {
      let finalUrl = job.url;
      // If the URL looks fake or missing, try to get it from grounding chunks
      if (!finalUrl || finalUrl === '#' || finalUrl.includes('example.com')) {
        finalUrl = chunks[index]?.web?.uri || chunks[0]?.web?.uri || '#';
      }
      
      return {
        ...job,
        url: finalUrl,
        postedDate: job.postedDate || "Recently posted"
      };
    });
  } catch (e) {
    console.warn("Parsing jobs JSON failed, trying to recover from text", e);
    // If JSON parsing fails, the model might have returned text instead of JSON despite the schema
    return [];
  }
};
