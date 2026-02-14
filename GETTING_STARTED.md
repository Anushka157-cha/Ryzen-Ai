# Getting Started Guide

Welcome! This guide will help you go from zero to a deployed AI UI Generator in under 30 minutes.

## 📋 What You'll Need

- **Computer**: Windows, Mac, or Linux
- **OpenAI API Key**: [Get one here](https://platform.openai.com/api-keys)
- **GitHub Account**: [Sign up here](https://github.com/join)
- **30 minutes**: Follow along step-by-step

## 🚀 Quick Start (5 Steps)

### Step 1: Open Your Terminal

**Windows**: PowerShell (Right-click Start → Windows PowerShell)  
**Mac/Linux**: Terminal

Navigate to your project folder:
```bash
cd "C:\Users\Anushka\OneDrive\Desktop\Ryzen Ai"
```

### Step 2: Run Setup Script

**Windows (PowerShell):**
```powershell
.\setup.ps1
```

**Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

This will:
- ✅ Check Node.js and npm
- ✅ Install dependencies
- ✅ Create .env file
- ✅ Initialize Git repository

### Step 3: Add Your API Key

1. Get your OpenAI API key from [platform.openai.com](https://platform.openai.com/api-keys)
2. Open the `.env` file in the project folder
3. Replace `your_openai_api_key_here` with your actual key:
   ```env
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
4. Save the file

### Step 4: Start the Development Server

```bash
npm run dev
```

You should see:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Step 5: Open the Application

Open your browser and go to: **http://localhost:3000**

🎉 **You're ready!**

---

## 🎨 Try Your First UI Generation

### Example 1: Simple Dashboard

In the chat panel, type:
```
Create a dashboard with a sidebar containing Home, Analytics, and Settings menu items, and three statistics cards showing Users (1,234), Revenue ($45,678), and Growth (23%)
```

Click **"Generate UI"** and watch the magic happen!

### Example 2: Modify the UI

After generation completes, try modifying:
```
Add a bar chart below the cards showing monthly revenue data
```

### Example 3: Refine Further

Continue iterating:
```
Make the design more minimal and change the button colors to blue
```

---

## 📚 Understanding the Interface

### Left Panel: Chat
- **Purpose**: Input your UI descriptions
- **Features**: 
  - Type natural language prompts
  - View version history
  - Roll back to previous versions

### Middle Panel: Code
- **Purpose**: View and edit generated code
- **Features**:
  - Syntax-highlighted code editor
  - Explanation tab (AI's reasoning)
  - Copy code button

### Right Panel: Preview
- **Purpose**: See your UI rendered live
- **Features**:
  - Real-time preview
  - Refresh button
  - Error display

---

## 🧪 Testing Your Setup

Run through this checklist to make sure everything works:

1. **Generate a UI**
   - [ ] Type a prompt and click Generate
   - [ ] Wait for generation (5-15 seconds)
   - [ ] See code appear in middle panel
   - [ ] See UI render in right panel

2. **View Explanation**
   - [ ] Click "Explanation" tab in middle panel
   - [ ] See AI's reasoning for component choices

3. **Modify the UI**
   - [ ] Type a modification prompt
   - [ ] Click "Modify UI"
   - [ ] See incremental changes (not full rewrite)

4. **Check Version History**
   - [ ] Click "History" button in chat panel
   - [ ] See all previous versions
   - [ ] Click a version to roll back

5. **Edit Code Manually**
   - [ ] Make a small change in the code editor
   - [ ] See preview update automatically

If all checks pass, you're good to go! ✅

---

## 🐛 Troubleshooting

### Issue: "OpenAI API key not configured"

**Solution:**
1. Check your `.env` file exists
2. Verify the key starts with `sk-`
3. Restart the dev server: `Ctrl+C` then `npm run dev`

### Issue: "Port 3000 already in use"

**Solution:**
```bash
npm run dev -- -p 3001
```
Then open http://localhost:3001

### Issue: "Module not found" or "Cannot find module"

**Solution:**
```bash
npm install
```

### Issue: Build errors

**Solution:**
```bash
# Clear cache and reinstall
rmdir /s /q node_modules .next  # Windows
rm -rf node_modules .next        # Mac/Linux

npm install
npm run dev
```

### Issue: Preview not showing

**Solution:**
1. Check browser console for errors (F12)
2. Click the "Refresh" button in preview panel
3. Try a simpler prompt first

---

## 📖 Next Steps

### 1. Learn the Components

Available components:
- **Button**: Variants (primary, secondary, outline, danger)
- **Card**: With title, content, footer
- **Input**: Text, email, password, number
- **Table**: Data tables with columns
- **Modal**: Overlay dialogs
- **Sidebar**: Side navigation
- **Navbar**: Top navigation
- **Chart**: Bar, line, pie charts

### 2. Try Examples

Check [EXAMPLES.md](EXAMPLES.md) for 20+ detailed examples:
- Login forms
- Dashboards
- Data tables
- Admin panels
- E-commerce pages

### 3. Understand the Architecture

Read [ARCHITECTURE.md](ARCHITECTURE.md) to learn:
- How the AI agent works
- Component system design
- Validation and safety
- Technical decisions

### 4. Prepare for Deployment

When ready to deploy, see [DEPLOYMENT.md](DEPLOYMENT.md) for:
- Vercel deployment guide
- Environment variable setup
- Production best practices

---

## 🎯 Assignment Requirements

This project meets all requirements:

✅ Deterministic component system  
✅ Multi-step AI agent (Planner → Generator → Explainer)  
✅ Claude-style three-panel UI  
✅ Iteration support (incremental edits)  
✅ Version history and rollback  
✅ Safety and validation  
✅ Comprehensive documentation

---

## 🚀 Deployment Guide (Quick Version)

### Deploy to Vercel (5 minutes)

1. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/yourusername/ai-ui-generator.git
   git push -u origin main
   ```

2. **Deploy**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repo
   - Add environment variable: `OPENAI_API_KEY=your_key`
   - Click "Deploy"

3. **Done!**
   - Your app is now live at `your-project.vercel.app`

---

## 🎬 Creating Your Demo Video

### Quick Tips

1. **Plan your recording** (5-7 minutes total)
   - Introduction (30s)
   - Show UI generation (1.5min)
   - Show modification (1.5min)
   - Show version history (1min)
   - Explain architecture (1min)
   - Conclusion (30s)

2. **Use Loom** (easiest)
   - Go to [loom.com](https://www.loom.com)
   - Install browser extension
   - Click to record
   - Share the link

3. **Recording checklist**
   - Close unnecessary tabs
   - Turn off notifications
   - Test audio first
   - Do a practice run

---

## 📧 Submission

When ready to submit:

**Email to**: jayant@get-ryze.ai

**Subject**: "AI UI Generator Assignment – [Your Name]"

**Include**:
1. GitHub repository link
2. Deployed app URL (Vercel)
3. Demo video link (Loom/YouTube)

**Email template:**
```
Subject: AI UI Generator Assignment – [Your Name]

Hello,

I am submitting my AI UI Generator assignment.

GitHub: https://github.com/yourusername/ai-ui-generator
Deployed: https://ai-ui-generator.vercel.app
Video: https://www.loom.com/share/xxxxx

Thank you for your consideration.

Best regards,
[Your Name]
```

---

## 💡 Pro Tips

1. **Start Simple**: Test with simple prompts first
2. **Iterate**: Make small changes, not big rewrites
3. **Use Examples**: Check EXAMPLES.md for inspiration
4. **Read Explanations**: Learn from the AI's reasoning
5. **Version Control**: Use history to experiment freely

---

## 🆘 Need Help?

Resources:
- **README.md**: Full documentation
- **QUICKSTART.md**: Detailed setup
- **EXAMPLES.md**: Use case examples
- **ARCHITECTURE.md**: Technical deep dive
- **DEPLOYMENT.md**: Deployment guides

Still stuck? Check:
- Browser console (F12) for errors
- Terminal output for server errors
- `.env` file for API key issues

---

## ✨ Success Checklist

Before considering yourself "done":

- [ ] App runs locally without errors
- [ ] Can generate multiple UIs
- [ ] Can modify UIs iteratively
- [ ] Version history works
- [ ] Code is on GitHub
- [ ] App is deployed to Vercel
- [ ] Demo video is recorded
- [ ] All documentation is complete
- [ ] Ready to submit!

---

## 🎉 You're All Set!

You now have:
- ✅ A working AI UI generator
- ✅ Deterministic component system
- ✅ Multi-step AI agent
- ✅ Production-ready deployment
- ✅ Comprehensive documentation
- ✅ Everything needed for submission

**Time to create amazing UIs with AI!** 🚀

---

## 📞 Support

Questions? Check:
1. This guide
2. README.md
3. EXAMPLES.md
4. ARCHITECTURE.md

Contact: jayant@get-ryze.ai

---

**Happy coding!** 🎨✨
