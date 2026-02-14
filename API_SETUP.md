# 🚀 API Setup Guide - Free API कैसे Use करें

## ✅ आपका Groq API Key Configure हो गया है!

आपकी `.env` file में Groq API key सफलतापूर्वक add हो गई है। अब आपका application real AI API use करेगा!

## 🎯 अगले Steps

### 1. Development Server Start करें

```bash
npm run dev
```

या

```bash
yarn dev
```

### 2. Browser में Open करें

```
http://localhost:3000
```

### 3. Test करें

Application में कुछ UI generate करने की कोशिश करें, जैसे:
- "Create a login form"
- "Make a dashboard with cards"
- "Add a data table"

---

## 🆓 Free API Options

### 1. **Groq** (आप यह Use कर रहे हैं - अभी Active है! ✅)

- **Speed**: बहुत तेज़ ⚡
- **Cost**: बिल्कुल Free 🎉
- **Models**: Llama 3.3 70B
- **Get Key**: https://console.groq.com/keys
- **Limits**: Per day requests limit (काफी है development के लिए)

**अभी आपका Groq API key active है!**

### 2. **OpenAI**

- **Cost**: नए users को $5 free credit
- **Models**: GPT-4, GPT-3.5
- **Get Key**: https://platform.openai.com/api-keys
- **Setup**: `.env` में `OPENAI_API_KEY=your_key_here` add करें

### 3. **Cohere**

- **Cost**: Free tier available
- **Models**: Command, Command Light
- **Get Key**: https://dashboard.cohere.com/api-keys
- **Setup**: Code में integration की जरूरत है

### 4. **Hugging Face**

- **Cost**: Completely Free
- **Models**: कई open-source models
- **Get Key**: https://huggingface.co/settings/tokens
- **Speed**: Slower than Groq

---

## 🔧 Configuration

### Current Setup (`.env` file):

```env
# Groq API (Active)
GROQ_API_KEY=your_groq_api_key_here

# OpenAI API (Optional)
# OPENAI_API_KEY=your_openai_key_here

# Demo Mode (Real API use करने के लिए false रखें)
DEMO_MODE=false
```

### API Provider Priority:

Application सबसे पहले Groq API को try करती है, फिर OpenAI को fallback के रूप में use करती है।

1. **Groq API** - पहली priority (अभी active है)
2. **OpenAI API** - Fallback option

---

## 🐛 Troubleshooting

### API Key काम नहीं कर रही?

1. Check करें कि `.env` file सही folder में है
2. Development server restart करें: `Ctrl+C` फिर `npm run dev`
3. API key में कोई extra space नहीं होनी चाहिए
4. Groq console में check करें कि key valid है: https://console.groq.com/keys

### Rate Limit Error?

- Groq free tier में daily limits हैं
- Thode time wait करें (1-2 minutes)
- या OpenAI API key add करें as backup

### "API key not configured" Error?

1. `.env` file server restart के बाद load होती है
2. Server restart करें: Terminal में `Ctrl+C` फिर `npm run dev`

---

## 📊 Usage Tips

### Best Practices:

1. **Simple prompts use करें** - Clear aur specific
2. **Groq super fast है** - Complex UIs के लिए भी
3. **Demo mode off रखें** - Real results के लिए

### Example Prompts:

```
✅ Good:
- "Create a login form with email and password"
- "Make a dashboard with 3 cards showing stats"
- "Add a navbar with home, about, contact links"

❌ Avoid:
- "make something" (too vague)
- "best ui ever with everything" (too complex)
```

---

## 🎉 Done!

आपका application अब Groq AI use कर रहा है - **fast, free, और powerful!** 

Development server start करें और coding शुरू करें! 🚀

---

## 📞 Need Help?

- Groq Documentation: https://console.groq.com/docs
- Groq Discord: Join their community
- Issues: अगर कोई problem हो तो error message share करें

---

**Happy Coding! 🎨✨**
