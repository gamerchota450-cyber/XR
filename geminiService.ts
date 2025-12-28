
import { GoogleGenerativeAI } from "@google/generative-ai";

export const getSmartReply = async (messages: string[]) => {
  try {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const response = await model.generateContent(`You are an AI assistant in XR Messenger. Based on the following chat context, suggest 3 short, premium, and concise replies for the user.
      Context: ${messages.join('\n')}
      Output should be strictly 3 options separated by commas.`);
    return response.response.text().split(',').map(s => s.trim()) || [];
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const transcribeVoice = async (base64Audio: string) => {
  try {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const response = await model.generateContent({
      contents: [{
        role: "user",
        parts: [
          { text: "Please transcribe this audio message accurately. Return only the transcription text, no meta-talk." },
          { inlineData: { data: base64Audio, mimeType: "audio/wav" } }
        ]
      }]
    });
    return response.response.text();
  } catch (error) {
    console.error("Transcription Error:", error);
    return "Transcription failed. Network sync error.";
  }
};

export const translateMessage = async (text: string, targetLanguage: string = "English") => {
  try {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const response = await model.generateContent(`Translate the following message to ${targetLanguage}. Keep the tone consistent with a premium messenger.
      Message: "${text}"
      Return only the translated text.`);
    return response.response.text();
  } catch (error) {
    console.error("Translation Error:", error);
    return null;
  }
};

export const getSmartMatchReason = async (userBio: string, targetBio: string) => {
  try {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const response = await model.generateContent(`Compare these two user bios for a messenger app and provide a 5-word "Compatibility Reason".
      User 1: ${userBio}
      User 2: ${targetBio}
      Example output: "Both love AI and Crypto"`);
    return response.response.text();
  } catch (error) {
    return "Similar interests detected";
  }
};
