
import { GoogleGenAI } from "@google/genai";
import { MODEL_NAME, SYSTEM_INSTRUCTIONS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Helper to extract JSON from a model response that might contain markdown blocks.
 */
const parseModelJson = (text: string) => {
  try {
    // Attempt to find JSON content between markers or just the first { or [
    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}');
    if (jsonStart !== -1 && jsonEnd !== -1) {
      const jsonString = text.substring(jsonStart, jsonEnd + 1);
      return JSON.parse(jsonString);
    }
    
    const arrayStart = text.indexOf('[');
    const arrayEnd = text.lastIndexOf(']');
    if (arrayStart !== -1 && arrayEnd !== -1) {
      const jsonString = text.substring(arrayStart, arrayEnd + 1);
      return JSON.parse(jsonString);
    }

    return JSON.parse(text);
  } catch (e) {
    console.error("Error parsing model JSON:", e, "Raw text:", text);
    throw new Error("Failed to parse AI response. The model might have returned malformed data.");
  }
};

export const analyzeVideo = async (title: string, description: string, tags: string[]) => {
  const prompt = `Analyze this video:
    Title: ${title}
    Description: ${description}
    Tags: ${tags.join(', ')}
    
    IMPORTANT: You MUST return a valid JSON object strictly following this structure:
    {
      "seoScore": number (0-100),
      "retentionScore": number (0-100),
      "ctrScore": number (0-100),
      "suggestions": {
        "titles": string[],
        "hooks": string[],
        "descriptionImprovements": string,
        "keywordGaps": string[],
        "thumbnailStrategy": string
      },
      "pacingAnalysis": string
    }
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTIONS.ANALYZER,
    }
  });

  return parseModelJson(response.text || '{}');
};

export const analyzeThumbnail = async (base64Image: string, mimeType: string) => {
  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: mimeType,
    },
  };
  const textPart = { 
    text: `Analyze this YouTube thumbnail for maximum organic CTR. 
    IMPORTANT: You MUST return a valid JSON object strictly following this structure:
    {
      "overallScore": number (0-100),
      "colorAnalysis": string,
      "contrastScore": number (0-100),
      "emotionDetected": string,
      "abTestIdeas": string[],
      "visualHierarchy": string
    }` 
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [imagePart, textPart] },
    config: {
      systemInstruction: SYSTEM_INSTRUCTIONS.THUMBNAIL,
    }
  });

  return parseModelJson(response.text || '{}');
};

export const optimizeSeo = async (title: string, description: string, tags: string) => {
  const prompt = `Optimize the following YouTube metadata:
    Original Title: ${title}
    Original Description: ${description}
    Original Tags: ${tags}
    
    IMPORTANT: You MUST return a valid JSON object strictly following this structure:
    {
      "optimizedTitles": string[],
      "enhancedDescription": string,
      "recommendedTags": string[],
      "seoStrength": number,
      "justification": string
    }
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTIONS.SEO,
    }
  });

  return parseModelJson(response.text || '{}');
};

export const generateContentIdeas = async (niche: string) => {
  const prompt = `Generate 5 trending video ideas for the niche: ${niche}.
  IMPORTANT: You MUST return a valid JSON array of objects strictly following this structure:
  [
    {
      "topic": string,
      "hook": string,
      "potential": "High" | "Medium" | "Trending",
      "niche": string
    }
  ]`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTIONS.PLANNER,
    }
  });

  return parseModelJson(response.text || '[]');
};

export const analyzeChannel = async (handle: string) => {
  const prompt = `Provide an audit and estimate metrics for the YouTube channel handle: ${handle}. 
  If you don't have real-time access, provide a highly probable niche analysis and benchmark metrics based on typical growth in that niche.
  
  IMPORTANT: You MUST return a valid JSON object strictly following this structure:
  {
    "info": {
      "handle": string,
      "title": string,
      "subscriberCount": string (e.g. "12.5K"),
      "videoCount": string,
      "niche": string,
      "description": string
    },
    "metrics": {
      "impressions": string,
      "ctr": string,
      "avgWatchTime": string,
      "subscribers": string,
      "chartData": [
        { "name": "Mon", "views": number, "watchTime": number },
        { "name": "Tue", "views": number, "watchTime": number },
        { "name": "Wed", "views": number, "watchTime": number },
        { "name": "Thu", "views": number, "watchTime": number },
        { "name": "Fri", "views": number, "watchTime": number },
        { "name": "Sat", "views": number, "watchTime": number },
        { "name": "Sun", "views": number, "watchTime": number }
      ]
    }
  }`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: "You are an expert YouTube Channel Auditor. Provide realistic performance data for the requested handle.",
    }
  });

  return parseModelJson(response.text || '{}');
};
