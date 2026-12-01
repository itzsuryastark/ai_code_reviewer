# AI Code Reviewer 🤖

A web app that reviews your code with an LLM. Paste code or upload a file and get back line-by-line suggestions, an improved version, equivalent code in Java, C and C++, time and space complexity, and learning links.

<!-- Add a screenshot or GIF here: ![AI Code Reviewer demo](docs/demo.gif) -->

**Live demo:** _coming soon_

## Features

- Code editor with syntax highlighting (Prism)
- Upload a source file (`.js .py .css .cpp .cs .ts .html .json .java`) or paste code directly
- One click review powered by the Groq API (Kimi K2 model)
- Structured response rendered as Markdown with highlighted code blocks:
  - Suggestions, quoting the original code line by line
  - Improved code in Python
  - The improved code converted to Java, C and C++
  - Time and space complexity
  - Personalized learning links
- Dark UI built with Tailwind CSS

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS, Axios, Prism, react-simple-code-editor, react-markdown, rehype-highlight |
| Backend | Node.js, Express 5, CORS, dotenv |
| AI | Groq API (`groq-sdk`) with `moonshotai/kimi-k2-instruct-0905` |

## How it works

```
React editor  --POST /ai/get-review { code }-->  Express route
                                                    |
                                              controller (validates input)
                                                    |
                                              service (builds prompt, calls Groq)
                                                    |
React renders Markdown  <------ review text --------+
```

The backend follows a routes, controllers, services layout (`backend/src`).

## Getting started

**Prerequisites:** Node.js 18 or newer and a [Groq API key](https://console.groq.com).

```bash
git clone https://github.com/itzsuryastark/ai_code_reviewer.git
cd ai_code_reviewer
```

**Backend** (runs on port 3000)

```bash
cd backend
npm install
echo "GROQ_API_KEY=your_key_here" > .env
node server.js
```

**Frontend** (Vite dev server, usually port 5173)

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints. The frontend currently calls `http://localhost:3000`.

## API

`POST /ai/get-review`

```json
{ "code": "def add(a, b):\n    return a + b" }
```

Returns the review as Markdown text. Responds with `400` if `code` is missing.

## Project structure

```
backend/
  server.js               # starts the server on port 3000
  src/
    app.js                # Express app, CORS, routes
    routes/ai.routes.js
    controllers/ai.controllers.js
    services/ai.services.js   # prompt + Groq call
frontend/
  src/App.jsx             # editor, upload, review panel
```

## Known limitations and roadmap

- The review prompt is written for Python input, and the editor always highlights as JavaScript. Language auto-detection is next.
- Add loading and error states in the UI.
- Move the API URL into an environment variable (`VITE_API_URL`) and deploy the app.
- Add rate limiting and input size limits on the backend.
- Add tests.

## Author

**Surya Sashank** · [LinkedIn](https://www.linkedin.com/in/suryasashank/) · [GitHub](https://github.com/itzsuryastark)
