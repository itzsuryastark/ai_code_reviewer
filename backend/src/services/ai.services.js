const { get } = require("../app");
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function getResponse(prompt) {
  const messages = [
    {
      role: "system",
      content: `Act as an expert in programming languages who has read through many programming advice online for Python, Java, C, and C++.
                can you please help suggest improvements for the given Python configDotenv, mentioning the existing code line by line with indentation?
                Can you also convert the improved code version to Java, C, and C++?
                Can you also give time and space complexities for the improved code version?
                While responding, can you use this format?
                Suggestions
                Improved code in Python
                Improved code in Java, C, and C++.
                Time and Space Complexities
                Personalized learning links`,
    },
    {
      role: "user",
      content: prompt,
    },
  ];

  const completion = await openai.chat.completions.create({
    model: "gpt-4.1", // or "gpt-3.5-turbo"
    messages,
    temperature: 0.7,
    max_tokens: 1500,
  });
  return completion.choices[0].message.content;
}

module.exports = getResponse;
