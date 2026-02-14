# Project Reflections

## Why I Built This

I wanted to create something that combines AI with a deterministic system. Most AI code generators are unpredictable - they generate different code each time, use random libraries, and are hard to debug. This project solves that by using a fixed set of components, kind of like constraining the AI to use LEGO blocks instead of inventing new pieces every time.

## What I Learned

### 1. Prompt Engineering is Hard

Getting the LLM to consistently follow rules took way more iteration than I expected. I had to:
- Add tons of examples to the prompts
- Be very explicit about what NOT to do
- Include output format examples
- Add validation as a safety net

The generator prompt alone went through like 15 revisions before it started producing good results.

### 2. Component Determinism Works

The fixed component library approach actually works really well! Benefits:
- Users know what to expect
- Code is debuggable
- UI stays consistent
- Easy to validate output

The constraint actually makes the AI  more useful, not less.

### 3. Three-Step Agent Design

Breaking the generation into Plan → Generate → Explain made a huge difference:
- Each step can be optimized independently
- Easier to debug when things go wrong
- The explanations help users understand decisions
- Can add more steps later if needed

### 4. Validation Matters

Can't trust AI output blindly. The validation layer catches:
- Security attempts (eval, dangerouslySetInnerHTML)
- Invalid components
- Malicious prompts
- Broken code

This was super important for making it production-ready.

## What Went Well

- The component library design - worked exactly as planned
- Groq integration - way faster than OpenAI
- Version history - users love being able to roll back
- Live preview - instant feedback is great
- Documentation - actually took time to write good docs

## What Could Be Better

### Technical Debt
- Should have added tests from the start
- Regex-based validation is fragile (should use AST parsing)
- Error messages could be more helpful
- No loading progress indicator

### Features I Wanted But Didn't Have Time For
- Mobile responsive preview
- Export to CodeSandbox /StackBlitz
- More components (Tabs, Accordion, etc.)
- Diff view between versions
- Collaborative editing
- Custom component templates

### UX Improvements Needed
- Better onboarding
- Example prompts in the UI
- Keyboard shortcuts
- Dark mode (everyone wants dark mode)
- Better mobile experience

## Interesting Edge Cases I Found

1. **Very long prompts** (500+ words) work but are slow. Maybe add a character limit?

2. **Ambiguous requests** like "make it better" don't work well. Need to guide users to be specific.

3. **Modification requests** sometimes cause full rewrites. Had to add explicit instructions to the prompt about incremental changes.

4. **Component combinations** - some components don't play well together (e.g., Modal inside Sidebar). Need better guidance.

5. **State management** - AI doesn't always add useState when it should. Added examples to fix this.

## Performance Notes

- Average generation: 8-12 seconds with OpenAI
- With Groq: 5-7 seconds (much better!)
- Added 2-second delays between steps to avoid rate limits frustrating but necessary

## Security Considerations

Had to think about:
- XSS attacks through generated code ✓ Validated
- Prompt injection ✓ Input sanitization
- Code injection ✓ No eval or Function constructor
- API key exposure ✓ Server-side only

The validation layer was crucial for this.

## What I'd Do Differently Next Time

1. **Start with tests** - would have caught bugs earlier
2. **Use a proper code parser** - regex is fragile
3. **Add analytics** - would be nice to see what prompts people use
4. **Version the prompts** - for A/B testing different approaches
5. **Add streaming** - show generation progress in real-time

## Cool Things That Happened

- The explainer agent was almost an afterthought but turned out to be users' favorite feature
- Groq API is seriously impressive - way faster than expected
- The deterministic approach actually makes the UI more useful
- Version history is used more than I thought it would be

## Final Thoughts

This was a fun project. The combination of AI flexibility with deterministic constraints works well. There's definitely room for improvement, but it's a solid V1.

The hardest part was getting the AI to be consistent. The most rewarding part was seeing it actually generate useful UIs.

Would I build this again? Yes, but with tests from day one 😅

---

Built over a few weeks, lots of coffee, and too many prompt iterations to count.
