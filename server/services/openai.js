const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy-key', // Dummy key to prevent initialization error if not set
});

async function analyzeText(text) {
  if (process.env.MOCK_AI === 'true') {
    console.log('Using MOCK AI response');
    return {
      summary: [
        "This is a mocked summary bullet 1.",
        "This is a mocked summary bullet 2.",
        "This is a mocked summary bullet 3."
      ],
      keywords: ["mock", "test", "ai"],
      sentiment: "Positive"
    };
  }

  try {
    const completion = await openai.chat.completions.create({
      messages: [
        { role: "system", content: "You are a helpful assistant that analyzes text." },
        { role: "user", content: `Analyze the following text and provide a JSON response with the following structure:
          {
            "summary": ["bullet 1", "bullet 2", "bullet 3"],
            "keywords": ["keyword1", "keyword2", "keyword3"],
            "sentiment": "Positive" | "Neutral" | "Negative"
          }

          Text:
          "${text}"`
        }
      ],
      model: "gpt-3.5-turbo",
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0].message.content);
    return result;
  } catch (error) {
    console.error("OpenAI API Error:", error);
    throw new Error("Failed to analyze text with AI.");
  }
}

module.exports = { analyzeText };
