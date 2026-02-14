# Deployment Guide

This guide provides step-by-step instructions for deploying the AI UI Generator to various platforms.

## Prerequisites

Before deploying, ensure you have:
- A GitHub account
- An OpenAI API key
- Your code committed to a Git repository

## Option 1: Vercel (Recommended)

Vercel provides the easiest deployment experience for Next.js applications.

### Steps

1. **Prepare Your Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Sign Up for Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with your GitHub account

3. **Import Project**
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

4. **Configure Environment Variables**
   - In the project settings, add:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (2-3 minutes)
   - Your app will be live at `your-project.vercel.app`

### Automatic Deployments

Vercel automatically deploys:
- **Production**: Every push to `main` branch
- **Preview**: Every pull request

## Option 2: Netlify

### Steps

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

2. **Environment Variables**
   ```
   OPENAI_API_KEY=your_key_here
   ```

3. **Deploy**
   - Connect your Git repository
   - Netlify will build and deploy automatically

## Option 3: Railway

Railway is great for full-stack applications.

### Steps

1. **Install Railway CLI** (optional)
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. **Deploy via Web**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"

3. **Configure**
   - Add environment variable: `OPENAI_API_KEY`
   - Railway will auto-detect Next.js

4. **Custom Domain** (optional)
   - Go to Settings → Domains
   - Add your custom domain

## Option 4: Self-Hosting (Docker)

### Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Deploy with Docker

```bash
# Build image
docker build -t ai-ui-generator .

# Run container
docker run -p 3000:3000 -e OPENAI_API_KEY=your_key ai-ui-generator
```

## Environment Variables

All deployment platforms need these environment variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

### Getting an OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to API Keys
4. Create a new key
5. Copy and save it securely

## Post-Deployment Checklist

After deployment, verify:

- [ ] Application loads without errors
- [ ] Can submit UI generation request
- [ ] Code appears in code panel
- [ ] Preview renders correctly
- [ ] Version history works
- [ ] Rollback functionality works
- [ ] No console errors

## Troubleshooting

### Build Fails

**Error**: `Module not found`
- **Solution**: Run `npm install` locally to update package-lock.json

**Error**: `TypeScript errors`
- **Solution**: Run `npm run build` locally to catch errors before deploying

### Runtime Errors

**Error**: `OpenAI API key not configured`
- **Solution**: Check environment variables are set correctly

**Error**: `Failed to generate UI`
- **Solution**: Check OpenAI API key is valid and has credits

### Performance Issues

**Slow response times**
- Consider upgrading to a paid hosting plan
- Check OpenAI API response times
- Enable caching for repeated requests

## Monitoring

### Vercel Analytics

Enable analytics in Vercel dashboard:
- Go to your project
- Click "Analytics"
- View performance metrics

### Error Tracking

Consider adding error tracking:
- [Sentry](https://sentry.io) for error monitoring
- [LogRocket](https://logrocket.com) for session replay

## Scaling Considerations

For production use at scale:

1. **Rate Limiting**
   - Implement rate limiting for API routes
   - Use Redis for distributed rate limiting

2. **Caching**
   - Cache common UI generations
   - Use CDN for static assets

3. **Database**
   - Add PostgreSQL for persistent storage
   - Store user projects and generations

4. **Queue System**
   - Use Bull or Bee-Queue for job processing
   - Handle long-running generations

## Security Best Practices

1. **API Key Management**
   - Never commit API keys to Git
   - Use environment variables
   - Rotate keys regularly

2. **Input Validation**
   - Already implemented in the app
   - Monitor for abuse patterns

3. **HTTPS**
   - All deployment platforms provide free SSL
   - Ensure HTTPS is enabled

## Cost Considerations

### OpenAI API Costs

- GPT-4 Turbo: ~$0.01-0.03 per generation (3 API calls)
- Budget: ~$10-50/month for moderate use

### Hosting Costs

- **Vercel**: Free tier available, Pro at $20/month
- **Netlify**: Free tier available, Pro at $19/month
- **Railway**: $5-20/month depending on usage

## Support

If you encounter issues:

1. Check the [README.md](README.md)
2. Review this deployment guide
3. Contact: jayant@get-ryze.ai
