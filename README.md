<<<<<<< HEAD
# AI UI Generator

An AI-powered tool that turns your plain English descriptions into working React UIs. The cool part? It only uses a fixed set of 8 components, so you get consistent, predictable results every time.

## What is this?

Basically, you tell the AI what kind of UI you want (like "create a login form" or "make a dashboard"), and it generates the React code for you. But instead of generating random code each time, it uses pre-built components - think of it like LEGO blocks. This makes the output way more reliable and easier to debug.

The app is inspired by Claude-Code's interface with three panels:
- Left panel: Chat to describe what you want
- Middle panel: See the generated code (you can edit it too!)
- Right panel: Live preview of the UI

### What makes it special

- **Deterministic components**: Always uses the same 8 components (Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart)
- **3-step AI process**: Plans first, generates code second, explains why third
- **Iterative edits**: You can modify existing UIs without starting from scratch
- **Version history**: Made a mistake? Just roll back to a previous version
- **Safe by design**: Input validation, component whitelist, security checks

---

## 🏗 Architecture Overview

### System Design

```
┌─────────────────────────────────────────────────────────────┐
│                        User Interface                        │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ Chat Panel  │  │  Code Panel  │  │  Preview Panel   │   │
│  │ (Intent +   │  │  (Generated  │  │  (Live Render)   │   │
│  │  History)   │  │   Code)      │  │                  │   │
│  └─────────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │  API Routes   │
                    └───────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    AI Agent Orchestrator                     │
│                                                               │
│  ┌──────────┐      ┌─────────────┐      ┌──────────────┐   │
│  │ PLANNER  │  →   │  GENERATOR  │  →   │  EXPLAINER   │   │
│  │          │      │             │      │              │   │
│  │ Analyzes │      │ Converts    │      │ Explains     │   │
│  │ intent   │      │ plan to     │      │ decisions    │   │
│  │ Creates  │      │ React code  │      │ in plain     │   │
│  │ plan     │      │             │      │ English      │   │
│  └──────────┘      └─────────────┘      └──────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │  Validation   │
                    │  - Component  │
                    │    Whitelist  │
                    │  - Security   │
                    │  - Safety     │
                    └───────────────┘
                            │
                            ▼
                ┌───────────────────────┐
                │ Fixed Component Lib   │
                │ Button, Card, Input,  │
                │ Table, Modal, Sidebar,│
                │ Navbar, Chart         │
                └───────────────────────┘
```

### Technology Stack

- **Frontend**: React 18, Next.js 14, TypeScript
- **Styling**: Tailwind CSS (predefined classes only)
- **AI**: OpenAI GPT-4 Turbo
- **State Management**: React Hooks
- **Deployment**: Vercel-ready

---

## 🎨 Component System Design

### Fixed Component Library

The application uses **8 deterministic components** that never change:

| Component | Purpose | Props |
|-----------|---------|-------|
| `Button` | Interactive buttons | variant, size, onClick, disabled |
| `Card` | Content containers | title, footer, variant |
| `Input` | Form inputs | label, type, value, onChange, error |
| `Table` | Data tables | columns, data, striped, hoverable |
| `Modal` | Overlay dialogs | isOpen, onClose, title, size |
| `Sidebar` | Side navigation | items, header, footer |
| `Navbar` | Top navigation | logo, items, actions |
| `Chart` | Data visualization | data, type (bar/line/pie), title |

### Design Constraints

**✅ ALLOWED**
- Using the 8 fixed components
- Composing layouts with flex/grid
- Setting component props
- Predefined Tailwind utility classes (spacing, layout)

**❌ PROHIBITED**
- Creating new components
- Inline styles (`style={{}}`)
- AI-generated CSS
- Dynamic Tailwind class generation
- External UI libraries

This ensures **visual consistency** and **deterministic behavior**.

---

## 🤖 AI Agent Design

### Three-Step Agent Pipeline

#### 1️⃣ **Planner**

**Responsibility**: Interprets user intent and creates a structured plan

**Input**: User's natural language description  
**Output**: JSON plan with layout, components, and reasoning

```typescript
{
  "layout": "Two-column layout with sidebar and main content",
  "components": ["Sidebar", "Card", "Button", "Chart"],
  "steps": [
    {
      "step": 1,
      "action": "Create navigation sidebar",
      "component": "Sidebar",
      "reasoning": "User needs persistent navigation"
    }
  ],
  "reasoning": "Dashboard layout best serves user's needs..."
}
```

**Prompt Strategy**: 
- Provides component descriptions and constraints
- Forces JSON output for structured planning
- Validates component choices against whitelist

#### 2️⃣ **Generator**

**Responsibility**: Converts plan into executable React code

**Input**: Plan + user intent + previous code (for modifications)  
**Output**: Valid React component code

**Key Features**:
- Incremental modifications (not full rewrites)
- Component-only imports from `@/components/ui`
- No inline styles or dynamic CSS
- Temperature: 0.3 for consistency

**Prompt Strategy**:
- Strict formatting rules (no markdown, no exports)
- Component naming convention (`GeneratedUI`)
- Modification awareness for iterative edits

#### 3️⃣ **Explainer**

**Responsibility**: Explains decisions in plain English

**Input**: Plan + generated code + user intent  
**Output**: Human-readable explanation

```typescript
{
  "overview": "Created a dashboard with statistics and navigation",
  "decisions": [
    {
      "component": "Card",
      "reason": "Provides visual separation for stat groups"
    }
  ],
  "layoutChoice": "Grid layout for responsive design",
  "modifications": ["Added modal for settings"]
}
```

**Prompt Strategy**:
- Focus on reasoning and tradeoffs
- Differentiate new generation vs modification
- JSON output for structured display

### Agent Orchestration

```typescript
// lib/agent/index.ts
export async function runAgent(
  userIntent: string,
  previousCode?: string,
  openaiKey?: string
): Promise<AgentResult> {
  // Step 1: Create Plan
  const plan = await createPlan(userIntent, previousCode, openaiKey);
  
  // Step 2: Generate Code
  const code = await generateCode(plan, userIntent, previousCode, openaiKey);
  
  // Step 3: Create Explanation
  const explanation = await createExplanation(
    plan, userIntent, code.code, !!previousCode, openaiKey
  );
  
  return { plan, code, explanation, timestamp: Date.now() };
}
```

---

## 🛡 Safety & Validation

### Component Whitelist Enforcement

```typescript
// lib/validation.ts
export function validateComponents(code: string): ValidationResult {
  // Extract used components
  const componentPattern = /<([A-Z][a-zA-Z]*)/g;
  const usedComponents = extractComponents(code);
  
  // Validate against whitelist
  const invalidComponents = usedComponents.filter(
    comp => !ALLOWED_COMPONENTS.includes(comp)
  );
  
  if (invalidComponents.length > 0) {
    return { isValid: false, errors: ['Invalid components detected'] };
  }
  
  return { isValid: true, errors: [] };
}
```

### Security Protections

1. **Prompt Injection Prevention**
   - Sanitize user input
   - Remove code block markers
   - Strip script tags and event handlers

2. **Code Execution Safety**
   - No `eval()` or `Function()` in generated code
   - No `dangerouslySetInnerHTML`
   - Controlled component execution in preview

3. **Import Validation**
   - Only `@/components/ui` imports allowed
   - Validation before rendering

---

## 🔄 Iteration & Edit Awareness

### Incremental Modifications

The system handles modifications differently from new generations:

**New Generation**:
```
User: "Create a login form"
→ Planner: New layout plan
→ Generator: Generate from scratch
→ Explainer: Explain initial design
```

**Modification**:
```
User: "Add a forgot password link"
→ Planner: Incremental change plan (includes previous code)
→ Generator: MODIFY existing code (not rewrite)
→ Explainer: Explain what changed and why
```

### Context Awareness

```typescript
const isModification = !!previousCode;

const contextPrompt = isModification
  ? "MODIFY the existing code - make targeted changes only"
  : "Generate new code from scratch";
```

The Generator receives explicit instructions to preserve existing structure when modifying.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-ui-generator.git
cd ai-ui-generator

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
```

### Configuration

Create a `.env` file:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Running Locally

```bash
# Development mode
npm run dev

# Open http://localhost:3000
```

### Building for Production

```bash
# Build
npm run build

# Start production server
npm start
```

---

## 📖 Usage Guide

### Basic Workflow

1. **Describe Your UI**
   - Type a natural language description in the chat panel
   - Example: "Create a user profile page with avatar, name, and bio"

2. **Review Generated Code**
   - View the generated React code in the middle panel
   - Switch to "Explanation" tab to see AI reasoning

3. **See Live Preview**
   - The right panel shows the rendered UI in real-time

4. **Iterative Modifications**
   - Type modifications: "Add a logout button in the top right"
   - The AI will modify the existing code incrementally

5. **Version Management**
   - Click "History" to see all versions
   - Click any version to roll back

### Example Prompts

**Initial Generation**:
```
"Create a dashboard with a sidebar navigation, statistics cards showing user count, revenue, and growth, and a bar chart"
```

**Modification**:
```
"Make it more minimal and add a settings modal"
```

**Refinement**:
```
"Change the chart to a line chart and use blue colors"
```

---

## 📁 Project Structure

```
ai-ui-generator/
├── components/
│   ├── ui/                    # Fixed component library
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Table.tsx
│   │   ├── Modal.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Navbar.tsx
│   │   ├── Chart.tsx
│   │   └── index.tsx          # Central export
│   └── layout/                # Layout components
│       ├── ChatPanel.tsx
│       ├── CodePanel.tsx
│       └── PreviewPanel.tsx
├── lib/
│   ├── agent/                 # AI agent system
│   │   ├── planner.ts         # Step 1: Planning
│   │   ├── generator.ts       # Step 2: Code generation
│   │   ├── explainer.ts       # Step 3: Explanation
│   │   └── index.ts           # Orchestrator
│   └── validation.ts          # Safety & validation
├── pages/
│   ├── api/
│   │   └── generate.ts        # API endpoint
│   ├── _app.tsx
│   ├── _document.tsx
│   └── index.tsx              # Main app
├── types/
│   └── agent.ts               # TypeScript types
├── styles/
│   └── globals.css
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

---

## ⚠️ Known Limitations

### Current Constraints

1. **Component Library Size**
   - Only 8 components available
   - Some UI patterns may be difficult to express
   - **Future**: Add more specialized components (Alert, Badge, etc.)

2. **Code Execution**
   - Uses `new Function()` for preview rendering
   - Potential security considerations in production
   - **Future**: Implement safer sandboxed execution

3. **AI Model Dependency**
   - Requires OpenAI API access
   - Response quality depends on GPT-4 availability
   - **Future**: Support multiple LLM providers

4. **No State Management**
   - Generated components are stateless or use local state
   - No global state management
   - **Future**: Add Redux/Context generation

5. **Limited Styling Options**
   - Basic Tailwind utilities only
   - No custom themes or design systems
   - **Future**: Configurable design tokens

### Edge Cases

- **Long code**: Very complex UIs may exceed token limits
- **Ambiguous intent**: Vague descriptions may produce unexpected results
- **Modification errors**: Sometimes AI may rewrite instead of modify

---

## 🎯 What Would Be Improved With More Time

### High Priority

1. **Enhanced Preview Sandbox**
   - Use iframe-based isolation
   - Better error boundaries
   - Hot module replacement

2. **Streaming Responses**
   - Show agent progress in real-time
   - Stream code generation
   - Better UX during generation

3. **Diff Visualization**
   - Show code changes between versions
   - Highlight modifications
   - Side-by-side comparison

4. **Component Schema Validation**
   - JSON Schema for component props
   - Runtime prop validation
   - Better error messages

### Medium Priority

5. **More Components**
   - Form components (Select, Checkbox, Radio)
   - Layout components (Grid, Stack)
   - Feedback components (Alert, Toast)

6. **Persistent Storage**
   - Save projects to database
   - User authentication
   - Share generated UIs

7. **Testing Suite**
   - Unit tests for agent logic
   - Integration tests for API
   - End-to-end tests with Playwright

8. **Better Code Formatting**
   - Prettier integration
   - Syntax highlighting
   - Code folding

### Nice to Have

9. **Export Options**
   - Download as React project
   - Export to CodeSandbox
   - Share via URL

10. **Accessibility**
    - ARIA labels in components
    - Keyboard navigation
    - Screen reader support

11. **Performance**
    - Code splitting
    - Caching of generations
    - Optimistic UI updates

12. **Analytics**
    - Track generation success rate
    - Component usage statistics
    - User behavior insights

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Generate new UI from description
- [ ] Modify existing UI
- [ ] Roll back to previous version
- [ ] Edit code manually in code panel
- [ ] View explanation
- [ ] Copy code to clipboard
- [ ] Test with invalid component usage
- [ ] Test with malicious input
- [ ] Test error handling

### Automated Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint
```

---

## 🚢 Deployment

### Deploying to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variable: `OPENAI_API_KEY`
   - Deploy!

3. **Environment Variables**
   - `OPENAI_API_KEY`: Your OpenAI API key

### Alternative Deployment Options

- **Netlify**: Works with Next.js
- **Railway**: Good for full-stack apps
- **Render**: Free tier available

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines

1. Maintain component determinism
2. Document prompt changes
3. Add tests for new features
4. Follow TypeScript best practices
5. Update README for major changes

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Assignment designed by Ryze AI team
- Inspired by Claude Code's UI generation
- Built with modern web technologies

---

## 📧 Contact

For questions or feedback, please contact: jayant@get-ryze.ai

---

## 🎬 Demo Video

> A 5-7 minute demo video showcasing:
> - Initial UI generation from natural language
> - Iterative modification via chat
> - Live preview updating
> - Explanation output from the AI
> - Rollback and version management

**Video Link**: [Add your demo video link here]

---

**Built with ❤️ for the Ryze AI Full-Stack Assignment**
=======
# Ryzen-Ai
>>>>>>> e2f5a43476e697787135a7c53b06f9c5e60a2b3c
