const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

const generateCaption = async (base64ImageFile) => {
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { text: "Caption this image." },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: {
      systemInstruction: `Generate a one-line professional caption for this image.
             It should be simple, elegant, and contextually accurate.
             Include 1-2 relevant emojis and 2-3 trending hashtags.
             Use clean tone, suitable for business or creative portfolio.`,
    },
  });
  return response.text;
};

module.exports = generateCaption;
