
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export async function transformImage(
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> {
  const ai = getAIClient();
  
  // Clean base64 string if it contains the data prefix
  const cleanBase64 = base64Image.split(',')[1] || base64Image;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error('No response from AI model');
    }

    const parts = response.candidates[0].content.parts;
    const imagePart = parts.find(part => part.inlineData);

    if (!imagePart || !imagePart.inlineData) {
      throw new Error('AI did not return an image part. Please try a different prompt or style.');
    }

    return `data:image/png;base64,${imagePart.inlineData.data}`;
  } catch (error) {
    console.error('Error in transformImage:', error);
    throw error;
  }
}
