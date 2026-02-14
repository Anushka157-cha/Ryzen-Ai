# Quick Setup Guide

If you just want to get this running quickly, follow these steps:

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up API KeyYou need either a Groq or OpenAI API key. I recommend Groq since it's free and faster.

Create a `.env` file:

```bash
# Option 1: Groq (recommended - free and fast)
GROQ_API_KEY=your_key_here
DEMO_MODE=false

# Option 2: OpenAI (if you have credits)
# OPENAI_API_KEY=your_key_here
# DEMO_MODE=false
```

Get a Groq key from: https://console.groq.com/keys

## 3. Run It

```bash
npm run dev
```

Then open http://localhost:3000

## 4. Try It Out

Type something like:
- "create a login form with email and password"
- "make a dashboard with statistics cards"
- "add a data table showing users"

That's it! The AI will generate the UI, show you the code, and render a live preview.

## Common Issues

**"Cannot read properties of undefined"**
- Refresh the page after starting the server

**"API key not configured"**
- Make sure your .env file is in the root directory
- Check that DEMO_MODE is set to false

**"Rate limit exceeded"**
- Wait a minute and try again
- Or switch to Groq API which has higher limits

**Nothing generates / stuck loading**
- Check the terminal for error messages
- Make sure your API key is valid
- Try a simpler prompt first

## What You Can Do

- Generate new UIs from descriptions
- Modify existing UIs incrementally
- Roll back to previous versions
- Edit the code manually
- Copy code to use in your projects

## Project Structure (Quick Overview)

```
/components/ui/      → The 8 fixed components
/lib/agent/          → AI logic (planner, generator, explainer)
/pages/              → Main app page and API route
/pages/api/generate.ts → Backend API that calls the AI
```

That's all you need to know to get started!
