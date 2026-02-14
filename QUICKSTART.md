# Quick Start Guide

Get up and running with the AI UI Generator in 5 minutes.

## Prerequisites

Make sure you have installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

## Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd ai-ui-generator
```

Or if you haven't created a repository yet:
```bash
cd "Ryzen Ai"
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages (React, Next.js, OpenAI SDK, etc.)

## Step 3: Configure OpenAI API Key

### Get Your API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to **API Keys** section
4. Click **"Create new secret key"**
5. Copy the key (you won't see it again!)

### Add to Environment File

Create a `.env` file in the project root:

```bash
# On Windows (PowerShell)
Copy-Item .env.example .env

# On macOS/Linux
cp .env.example .env
```

Edit the `.env` file and add your key:
```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

⚠️ **Important**: Never commit this file to Git!

## Step 4: Run the Development Server

```bash
npm run dev
```

You should see:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

## Step 5: Open the Application

Open your browser and go to:
```
http://localhost:3000
```

## Step 6: Generate Your First UI

Try these example prompts:

### Example 1: Simple Dashboard
```
Create a dashboard with a sidebar navigation and three statistics cards showing user count, revenue, and growth percentage
```

### Example 2: User Profile
```
Create a user profile page with a card containing an avatar placeholder, name input, email input, and a save button
```

### Example 3: Data Table
```
Create a page with a table showing user data with columns for name, email, role, and status
```

## Troubleshooting

### Port Already in Use

If port 3000 is occupied:
```bash
npm run dev -- -p 3001
```

### OpenAI API Errors

**Error**: "OpenAI API key not configured"
- Check your `.env` file exists
- Verify the key starts with `sk-`
- Restart the dev server after adding the key

**Error**: "You exceeded your current quota"
- Add credits to your OpenAI account
- Or use a different API key

### Build Errors

If you see TypeScript or build errors:
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Module Not Found

```bash
npm install
```

## Next Steps

### Learn the UI

The application has three panels:

1. **Left Panel (Chat)**
   - Type your UI description here
   - View version history
   - Roll back to previous versions

2. **Middle Panel (Code)**
   - View generated React code
   - Edit code manually
   - See AI explanation

3. **Right Panel (Preview)**
   - See live preview of your UI
   - Refresh if needed

### Try Modifications

After generating a UI, try modifying it:
```
Make it more minimal
Add a modal for user settings
Change the colors to blue
```

### Explore Components

Available components:
- Button (primary, secondary, outline, danger)
- Card (with title and footer)
- Input (text, email, password, number)
- Table (with columns and data)
- Modal (overlay dialog)
- Sidebar (navigation)
- Navbar (top navigation)
- Chart (bar, line, pie)

## Development Tips

### Hot Reload

The app automatically reloads when you save files. If it doesn't:
1. Check the terminal for errors
2. Refresh the browser manually
3. Restart the dev server

### VS Code Extensions

Recommended extensions:
- ESLint
- Prettier
- Tailwind CSS IntelliSense

### Viewing Logs

Watch the terminal for:
- API calls to OpenAI
- Agent steps (Planner → Generator → Explainer)
- Errors and warnings

## Common Issues

### 1. Styles Not Loading

Clear your browser cache or open in incognito mode.

### 2. Preview Not Updating

Click the "Refresh" button in the preview panel.

### 3. Server Crashes

Check the terminal for error messages and restart:
```bash
# Stop: Ctrl+C
npm run dev
```

## Building for Production

When ready to deploy:

```bash
# Build
npm run build

# Test production build locally
npm start
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions.

## Getting Help

- Check the [README.md](README.md) for detailed documentation
- Review [example use cases](./EXAMPLES.md)
- Open an issue on GitHub
- Contact: jayant@get-ryze.ai

## API Usage & Costs

Each UI generation makes **3 API calls** to OpenAI:
1. Planner (~500-1000 tokens)
2. Generator (~1000-2000 tokens)
3. Explainer (~500-1000 tokens)

**Estimated cost**: $0.01-0.03 per generation with GPT-4 Turbo

Budget accordingly for your use case.

## Success!

You're all set! Start creating amazing UIs with natural language.

Happy coding! 🚀
