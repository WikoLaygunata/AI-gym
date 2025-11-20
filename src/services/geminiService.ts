import { GoogleGenAI, Type } from "@google/genai";
import type { Schema } from "@google/genai";
import type { UserProfile, FitnessPlan } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

// Schema for structured output
const fitnessPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A brief, encouraging summary of the plan tailored to the user.",
    },
    workoutRoutine: {
      type: Type.ARRAY,
      description: "A list of workout days for the weekly routine.",
      items: {
        type: Type.OBJECT,
        properties: {
          dayName: { type: Type.STRING, description: "e.g., Monday - Chest & Triceps" },
          focus: { type: Type.STRING, description: "Primary focus of the day" },
          exercises: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sets: { type: Type.STRING },
                reps: { type: Type.STRING },
                rest: { type: Type.STRING },
                notes: { type: Type.STRING, description: "Form cues or tips" },
              },
              required: ["name", "sets", "reps", "rest", "notes"],
            },
          },
        },
        required: ["dayName", "focus", "exercises"],
      },
    },
    nutrition: {
      type: Type.OBJECT,
      description: "Daily nutritional targets and suggestions.",
      properties: {
        calories: { type: Type.INTEGER },
        protein: { type: Type.INTEGER, description: "in grams" },
        carbs: { type: Type.INTEGER, description: "in grams" },
        fats: { type: Type.INTEGER, description: "in grams" },
        mealExamples: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "3-5 example meals fitting the macros"
        },
        hydrationGoal: { type: Type.STRING, description: "Daily water intake recommendation" },
      },
      required: ["calories", "protein", "carbs", "fats", "mealExamples", "hydrationGoal"],
    },
  },
  required: ["summary", "workoutRoutine", "nutrition"],
};

export const generateFitnessPlan = async (profile: UserProfile): Promise<FitnessPlan> => {
  const prompt = `
    Generate a personalized fitness and nutrition plan for the following user:
    - Age: ${profile.age}
    - Gender: ${profile.gender}
    - Height: ${profile.height}cm
    - Weight: ${profile.weight}kg
    - Goal: ${profile.goal}
    - Experience Level: ${profile.experience}
    - Available Equipment: ${profile.equipment}
    - Workout Frequency: ${profile.daysPerWeek} days per week

    The plan should be realistic, safe, and effective. 
    Return the response strictly in JSON format matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: fitnessPlanSchema,
        systemInstruction: "You are an elite personal trainer and nutritionist designed to help users achieve their fitness goals safely.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as FitnessPlan;
  } catch (error) {
    console.error("Error generating plan:", error);
    throw error;
  }
};

export const getChatResponse = async (history: { role: string; parts: { text: string }[] }[], message: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      history: history,
      config: {
        systemInstruction: "You are FitGym, a helpful, motivating, and knowledgeable fitness assistant. Keep answers concise but informative.",
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, I'm having trouble connecting right now.";
  }
};