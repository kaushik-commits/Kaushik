
import { GoogleGenAI, Type } from "@google/genai";
import type { Quote, IkigaiData, IkigaiResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMotivationalQuote = async (): Promise<Quote> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a short, unique, and inspiring motivational quote. The author can be 'Anonymous' if unknown.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quote: { type: Type.STRING },
            author: { type: Type.STRING },
          },
          required: ["quote", "author"],
        },
      },
    });

    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);
    return parsed as Quote;
  } catch (error) {
    console.error("Error fetching motivational quote:", error);
    throw new Error("Failed to communicate with the AI model for a quote.");
  }
};

export const findMyIkigai = async (data: IkigaiData): Promise<IkigaiResult> => {
  const prompt = `
    You are an expert life coach specializing in the Japanese concept of Ikigai. Ikigai is the intersection of four key areas: what a person loves, what they are good at, what the world needs, and what they can be paid for. Analyze the following user-provided lists for each of these four areas and synthesize them to suggest 3-5 potential Ikigai paths. For each suggested path, provide a title and a brief explanation of how it connects the user's inputs.

    Here is the user's input:
    - What I love: ${data.love}
    - What I am good at: ${data.goodAt}
    - What the world needs: ${data.worldNeeds}
    - What I can be paid for: ${data.paidFor}

    Please provide your analysis in a clear, encouraging, and actionable tone.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "A brief, encouraging summary of the user's potential based on their inputs."
            },
            ikigaiPaths: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: {
                    type: Type.STRING,
                    description: "The title of the suggested Ikigai path (e.g., 'Eco-Tech Innovator')."
                  },
                  explanation: {
                    type: Type.STRING,
                    description: "A paragraph explaining how this path connects the user's four areas."
                  }
                },
                required: ["title", "explanation"]
              }
            }
          },
          required: ["summary", "ikigaiPaths"]
        }
      }
    });

    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);
    return parsed as IkigaiResult;

  } catch (error) {
    console.error("Error finding Ikigai:", error);
    throw new Error("Failed to communicate with the AI model for Ikigai analysis.");
  }
};
