import axios from "axios";

export async function askGemini(prompt) {
  // 1. CONSTRUCT THE URL: Append the API key as a query parameter
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  const urlWithKey = `${process.env.GEMINI_URL}?key=${GEMINI_API_KEY}`;
  
  // 2. CONSTRUCT THE BODY: Use the standard 'contents' structure
  const requestBody = {
    // The request to :generateContent uses 'contents'
    contents: [
      {
        // Each turn of the conversation/prompt has 'parts'
        parts: [
          {
            text: prompt,
          },
        ],
      },
    ],
    // Optional: Include any generation configuration here if needed
    // config: {
    //   temperature: 0.8,
    // }
  };
  
  const response = await axios.post(
    urlWithKey, // Use the URL with the API key
    requestBody,
    {
      headers: {
        "Content-Type": "application/json",
        // 3. REMOVE THE AUTHORIZATION HEADER to fix the 401 error
        // The API key is already in the URL.
        // "Authorization": `Bearer ${process.env.GEMINI_API_KEY}` 
      }
    }
  );

  // 4. ADJUST THE RESPONSE PARSING for the new structure
  // The response path is typically: data.candidates[0].content.parts[0].text
  return response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response received from Gemini.";
}