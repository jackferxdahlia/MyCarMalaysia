import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CarRecommendation } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const carSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    make: { type: Type.STRING, description: "Car manufacturer (e.g., Perodua, Honda, BYD, Proton)" },
    model: { type: Type.STRING, description: "Car model (e.g., Myvi, City, Dolphin)" },
    variant: { type: Type.STRING, description: "Specific variant recommended (e.g., 1.5 V, Premium)" },
    estimatedPrice: { type: Type.NUMBER, description: "Estimated On-The-Road price in MYR" },
    monthlyInstallment: { type: Type.NUMBER, description: "Estimated monthly loan repayment (9 years, 10% down, ~3.2% interest)" },
    estimatedFuelCost: { type: Type.NUMBER, description: "Estimated monthly fuel/charging cost" },
    estimatedMaintenanceCost: { type: Type.NUMBER, description: "Average monthly maintenance cost (annualized/12)" },
    insuranceAndRoadTaxMonthly: { type: Type.NUMBER, description: "Annual insurance + road tax divided by 12" },
    totalMonthlyCost: { type: Type.NUMBER, description: "Sum of installment, fuel, maintenance, and insurance" },
    affordabilityScore: { type: Type.NUMBER, description: "Score from 1-100 based on salary (100 = very affordable, <50 = risky)" },
    reasoning: { type: Type.STRING, description: "Concise reason why this car fits the budget." },
  },
  required: [
    "make", "model", "variant", "estimatedPrice", 
    "monthlyInstallment", "estimatedFuelCost", "estimatedMaintenanceCost", 
    "insuranceAndRoadTaxMonthly", "totalMonthlyCost", "affordabilityScore", "reasoning"
  ],
};

export const fetchCarRecommendations = async (salary: number, preferences: string = ""): Promise<CarRecommendation[]> => {
  const prompt = `
    Act as a Malaysian automotive financial advisor. 
    My monthly gross salary is RM${salary}. 
    Please recommend the Top 50 best cars available in Malaysia right now that I can possibly afford.
    
    User Preferences: ${preferences ? preferences : "Open to all brands (Japanese, Local, Chinese, Continental), including EVs and Hybrids."}

    CRITICAL THINKING & CALCULATION RULES:
    1.  **Financial Context**: 
        - Calculate Net Income (~88% of Gross).
        - "Safe" Zone: Installment < 15% of Net.
        - "Stretch" Zone: Installment up to 30% of Net (allowed to reach 50 cars, but score lower).
    2.  **DIVERSITY IS MANDATORY**:
        - You MUST include a mix of brands: Perodua, Proton, Toyota, Honda, Mazda, Nissan, Mitsubishi, Kia, Hyundai.
        - You MUST include Chinese brands if affordable: BYD, Chery, GWM (Ora), Neta, Proton (Geely-based).
        - You MUST include EVs and Hybrids (e.g., Neta V, BYD Dolphin, City RS, Corolla Cross Hybrid) if they fit within the "Stretch" budget.
    3.  **LIST GENERATION**:
        - Generate exactly 50 recommendations.
        - To reach 50, list different variants of the same model as separate entries (e.g., Saga Standard vs Saga Premium).
        - If new cars run out, you may include "Used" recommendations for premium models (e.g., Used Mazda 3, Used Honda Civic), explicitly marking the variant as "(Used 2020)" etc.
    4.  **COSTING ACCURACY**:
        - 'monthlyInstallment': 90% loan, 9 years, ~3.0-3.5% interest rate.
        - 'estimatedFuelCost': RON95 @ RM2.05/L. For EVs, estimate home charging (~RM60-80/month) vs public charging mix.
        - 'insuranceAndRoadTaxMonthly': Include standard NCD 0% estimates for first year.
    5.  **SORTING**:
        - Sort primarily by 'affordabilityScore' descending.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: carSchema,
        },
        systemInstruction: "You are an expert Malaysian car buyer assistant. You provide comprehensive lists (50 items) covering all fuel types (Petrol, Hybrid, EV) and brands.",
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return data as CarRecommendation[];
    }
    return [];
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate car recommendations.");
  }
};