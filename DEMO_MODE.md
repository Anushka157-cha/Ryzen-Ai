# 🎭 Demo Mode Guide

## What is Demo Mode?

Demo Mode lets you try the AI UI Generator **completely free** without needing an OpenAI API key. It uses pre-built example UIs to demonstrate the app's functionality.

## How to Enable Demo Mode

Demo mode is **now enabled** in your `.env` file:

```env
OPENAI_API_KEY=demo
DEMO_MODE=true
```

## Available Demo Examples

Try these prompts to see different UIs:

### 1. **Dashboard** 
**Prompt:** "Create a dashboard with sidebar and stats cards"
- Generates: Sidebar navigation + 3 statistics cards
- Components: Sidebar, Card, Button

### 2. **Login Form**
**Prompt:** "Create a login form"
- Generates: Centered login card with email/password inputs
- Components: Card, Input, Button

### 3. **Data Table**
**Prompt:** "Show me a data table"
- Generates: Navbar + user management table
- Components: Navbar, Table, Button

## Features You Can Test

✅ **All UI Features Work:**
- Three-panel layout (Chat, Code, Preview)
- Live code editing in middle panel
- Real-time preview updates
- Version history and rollback
- Code explanation panel

✅ **What's Different:**
- No API calls (instant responses)
- Limited to 3 example UIs
- Can't generate custom layouts beyond examples
- Keywords trigger specific demos

## Switching to Live Mode

When ready to use real AI generation:

1. **Get OpenAI API key**: https://platform.openai.com/signup
2. **Update `.env` file**:
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   DEMO_MODE=false
   ```
3. **Restart the server**: `npm run dev`

## Tips for Demo Mode

💡 **Use the right keywords:**
- "dashboard", "stats", "cards" → Dashboard UI
- "login", "form", "signin" → Login Form  
- "table", "list", "data" → Data Table

💡 **Still test everything:**
- Edit the generated code manually
- Try version history (generate multiple times)
- Test the rollback feature
- Modify the code and see live updates

## Benefits of Demo Mode

✅ **Zero Cost** - No API key needed  
✅ **Instant** - No API call delays  
✅ **Full UI Testing** - All features work  
✅ **Learn the System** - Understand how it works  
✅ **Perfect for Demos** - Show it to others  

---

**Ready to try?** Go to http://localhost:3000 and type one of the prompts above!
