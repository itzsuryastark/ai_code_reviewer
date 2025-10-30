const Groq = require("groq-sdk");
const { get } = require("../app");
const groq = new Groq({ apikey: process.env.GROQ_API_KEY });

async function getResponse(prompt) {
  const chatCompletion = await groq.chat.completions.create({
    model: "moonshotai/kimi-k2-instruct-0905",
    messages: [
      {
        role: "system",
        content: prompt,
      },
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
    ],
  });
  return chatCompletion.choices[0].message.content;
}

module.exports = getResponse;
