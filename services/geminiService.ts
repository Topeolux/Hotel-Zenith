
import { GoogleGenAI, Type } from "@google/genai";
import { Room, InventoryItem, Transaction } from '../types';

// IMPORTANT: In a real application, the API key would be handled securely and not exposed on the client-side.
// We are using a placeholder here for demonstration purposes, which will not work.
// The user of this application must set up their own environment variable.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateReportSummary = async (
    rooms: Room[],
    inventory: InventoryItem[],
    transactions: Transaction[]
): Promise<string> => {
    if (!API_KEY) {
        return Promise.resolve("API Key not configured. Could not generate summary.");
    }
    try {
        const prompt = `
            Analyze the following hotel data and provide a concise, insightful summary for a hotel manager.
            The summary should be in markdown format.

            Data:
            - Room Status: ${rooms.length} total rooms. 
                - Available: ${rooms.filter(r => r.status === 'Available').length}
                - Occupied: ${rooms.filter(r => r.status === 'Occupied').length}
                - Maintenance: ${rooms.filter(r => r.status === 'Maintenance').length}
            - Inventory: ${inventory.length} types of items. Some items might be low on stock.
                - Low stock items: ${inventory.filter(i => i.quantity < i.reorderLevel).map(i => i.name).join(', ')}
            - Financial Transactions: ${transactions.length} recent transactions.
                - Total Income: $${transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
                - Total Expense: $${transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0).toFixed(2)}

            Generate a summary covering:
            1.  **Overall Status**: A brief overview of the hotel's current state.
            2.  **Key Insights**: Point out any important details, such as high occupancy, low stock levels, or financial trends.
            3.  **Recommendations**: Suggest 1-2 actionable steps based on the data.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error generating report summary:", error);
        return "An error occurred while generating the report summary. Please check the console for details.";
    }
};

export const analyzeFeedbackSentiment = async (
    feedbackText: string
): Promise<{ sentiment: 'Positive' | 'Negative' | 'Neutral', summary: string }> => {
    if (!API_KEY) {
        return Promise.resolve({
            sentiment: 'Neutral',
            summary: 'API Key not configured. Could not analyze feedback.',
        });
    }

    try {
        const prompt = `
            Analyze the following hotel guest feedback. Determine the sentiment and provide a one-sentence summary.
            The sentiment must be one of: "Positive", "Negative", or "Neutral".

            Feedback: "${feedbackText}"
        `;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        sentiment: {
                            type: Type.STRING,
                            description: 'The sentiment of the feedback.',
                        },
                        summary: {
                            type: Type.STRING,
                            description: 'A one-sentence summary of the feedback.',
                        },
                    },
                    required: ["sentiment", "summary"]
                },
            },
        });

        const jsonStr = response.text.trim();
        const result = JSON.parse(jsonStr);
        return result;

    } catch (error) {
        console.error("Error analyzing feedback:", error);
        throw new Error("Failed to analyze feedback sentiment.");
    }
};
