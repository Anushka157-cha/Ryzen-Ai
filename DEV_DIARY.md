# Development Diary

Just keeping notes as I build this thing.

## Day 1 - Getting Started

Started the project with Next.js. Chose it because:
- Has API routes built in (don't need separate backend)
- Good TypeScript support
- Easy deployment to Vercel
- I'm familiar with it

Setup was pretty straightforward. Added Tailwind for styling.

## Day 2-3 - Component Library

Built the 8 fixed components. The key insight was making them deterministic - same inputs always give same outputs. No random styling, no dynamic components.

Had to think carefully about the props for each component. Made sure they're flexible enough to be useful but not so flexible that they become unpredictable.

## Day 4-5 - First AI Integration

Got the first version working with OpenAI. It was... rough. The AI would:
- Make up new components
- Use different styling approaches each time
- Sometimes return broken code

Learned that I need WAY more constraints and examples in the prompt.

## Day 6-7 - The Agent Pipeline

Big breakthrough: instead of one LLM call, split it into three:
1. Plan what to do
2. Generate the code
3. Explain the decisions

This made everything more reliable. Each step can focus on one thing.

## Day 8 - Validation Hell

Spent a whole day building validation. Needed to catch:
- XSS attacks
- Prompt injection
- Invalid components
- Broken code
- Security issues

Used regex for now (should probably use a proper parser later). But it works!

## Day 9-10 - The UI

Built the three-panel layout. Took inspiration from Claude's interface.

The preview panel was tricky. Had to use Babel to transform JSX at runtime. Added error boundaries to prevent crashes.

## Day 11 - Version History

Added the ability to save versions and rollback. This turned out to be super useful for testing - when the AI generates bad code, I can just go back to the previous version.

## Day 12-13 - Making Modifications Work

The hardest part was getting incremental modifications to work. The AI kept rewriting everything even for small changes.

Solution: explicitly tell it in the prompt to "make targeted changes only" and pass the previous code as context. Worked much better after that.

## Day 14 - Groq Integration

Found Groq API and it's AMAZING. So much faster than OpenAI and it's free! Integrated it as the primary option.

Cut generation time from 12 seconds to like 7 seconds. Huge improvement.

## Day 15-16 - Prompt Engineering Marathon

Spent two days just tweaking prompts. This is harder than I thought!

The generator prompt went through probably 15 iterations. Had to add tons of examples before it started producing consistent code.

Key learnings:
- Be extremely explicit
- Give multiple examples
- Tell it what NOT to do
- Validate everything anyway

## Day 17 - Bug Fixes

Fixed a bunch of issues:
- Table crashing with undefined data
- Sidebar needing default props
- Chart not handling empty data
- Preview panel errors

Added default values and better error handling.

## Day 18 - The Explainer

Added the explainer agent almost as an afterthought. Turns out people really like seeing WHY the AI made certain choices.

It was pretty easy to implement since I already had the pipeline setup.

## Day 19-20 - Documentation

Wrote docs. All of them. README, quick start, examples, deployment guide, architecture docs.

Documentation takes longer than I expected but it's important.

## Day 21 - Polish

Final touches:
- Better error messages
- Removed the annoying demo banner
- Cleaned up code comments
- Added TODOs for future work

## Current Status

It works! Not perfect, but it's usable and solves a real problem.

Things I'm happy with:
- The deterministic components approach
- Three-step agent design
- Live preview is smooth
- Documentation is comprehensive

Things I would improve:
- Add tests (should have done this from day 1)
- Better AST parsing instead of regex
- More components
- Export functionality
- Mobile view

## What's Next

Need to:
1. Test it more thoroughly
2. Deploy to Vercel
3. Make a demo video
4. Submit for the assignment

Overall, this was a great learning experience. Prompt engineering is harder than I thought, but the constraint-based approach to AI generation definitely works.

---

Final note: This took longer than I expected but I'm proud of how it turned out. The combination of AI flexibility with deterministic components is powerful.

Time to deploy and see if it gets me the job! 🤞
