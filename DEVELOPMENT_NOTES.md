# Development Notes

Just some notes I kept while building this project.

## Initial Setup

Started with Next.js + TypeScript because that's what I'm most comfortable with. Added Tailwind for styling since it's fast and the component library needs consistent styling.

## Challenges I Ran Into

### 1. Getting the AI to be consistent

The biggest pain point was getting the LLM to generate consistent code. At first, it would make up new components or use different styling approaches each time. Solved this by:
- Creating a strict component whitelist
- Adding tons of examples to the generator prompt
- Validating output before rendering

### 2. Rate limiting

Hit OpenAI rate limits pretty quickly during testing. Added:
- 2-second delays between agent steps
- Retry logic with exponential backoff
- Support for Groq as a faster (and free!) alternative

### 3. Live preview crashes

The preview panel would crash on invalid code. Fixed by:
- Using Babel to transform JSX safely
- Catching all errors and showing user-friendly messages
- Validating code before attempting to render

### 4. Making modifications work

Initially, the AI would rewrite everything even for small changes. Improved this by:
- Passing previous code in the prompt
- Explicitly telling it to make "incremental changes"
- Testing with modification-specific prompts

## What I'd Do Differently

- Maybe use a code parser instead of regex for validation
- Add unit tests (didn't have time)
- Could improve the explanation quality
- Version history could use better UX

## Tech Decisions

**Why Next.js?**
- API routes built-in
- Easy deployment to Vercel
- Good TypeScript support

**Why not use a UI library?**
- Wanted full control over components
- Needed deterministic behavior
- Custom components were actually easier

**Why client-side preview rendering?**
- Faster than server-side
- Can edit code and see changes instantly
- Security is handled via validation

## Future Ideas

- [ ] Add more components (maybe a Form wrapper?)
- [ ] Support for mobile responsive previews
- [ ] Export to CodeSandbox/StackBlitz
- [ ] Dark mode for the editor
- [ ] Collaborative editing?

## Random Notes

- Groq API is WAY faster than OpenAI for this use case
- The explainer agent was almost an afterthought but users love it
- Need to add better error messages
- Should probably add analytics

## Testing Notes

Tested with prompts like:
- "create a login form" ✅
- "add a forgot password link" ✅
- "make it more minimal" ✅
- "dashboard with charts" ✅
- Really long prompts (500+ words) ⚠️ works but slow
- Malicious inputs ✅ blocked by validation

## Performance

- Average generation time: 8-12 seconds (with delays)
- With Groq: 5-7 seconds
- Bundle size: ~250KB (could optimize)

---

Last updated: Working late on this, hope it all works! 🤞
