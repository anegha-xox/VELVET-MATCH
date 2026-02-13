
import { GoogleGenAI } from "@google/genai";
import { UserProfile } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function generateIcebreaker(user: UserProfile, match: UserProfile): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an AI wingman for the Velvet Match dating app.
      User 1: ${user.name}, Bio: ${user.bio}, Tags: ${user.tags.join(', ')}, Love Language: ${user.loveLanguage}.
      User 2 (Match): ${match.name}, Bio: ${match.bio}, Tags: ${match.tags.join(', ')}, Love Language: ${match.loveLanguage}.
      
      Generate a single, creative, engaging icebreaker message for User 1 to send to User 2 based on their shared interests or interesting differences. Keep it under 25 words.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text || "Hey! I noticed we both have some interesting vibes. Want to chat?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Hey! Your profile caught my eye. How's your day going?";
  }
}

export async function getCompatibilityInsight(user: UserProfile, match: UserProfile, score: number): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain why ${user.name} and ${match.name} are a ${score}% match.
      User 1: ${user.name}, Bio: ${user.bio}
      User 2: ${match.name}, Bio: ${match.bio}
      Focus on their values and lifestyle. Keep it to one short paragraph.`,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "You both share a unique outlook on life and complementary goals.";
  } catch (error) {
    return "Your values and lifestyles align perfectly for a strong connection.";
  }
}
