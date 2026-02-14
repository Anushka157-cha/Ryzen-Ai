# Project File Tree

```
Ryzen Ai/
│
├── 📚 Documentation (Start Here!)
│   ├── START_HERE.md ⭐ ← READ THIS FIRST!
│   ├── DOCUMENTATION_INDEX.md ← Navigation guide
│   ├── README.md ← Main documentation
│   ├── GETTING_STARTED.md ← Detailed setup guide
│   ├── QUICKSTART.md ← 5-minute quick start
│   ├── EXAMPLES.md ← 20+ usage examples
│   ├── ARCHITECTURE.md ← Technical deep dive
│   ├── DEPLOYMENT.md ← Deployment guides
│   ├── SUBMISSION_CHECKLIST.md ← Pre-submission checklist
│   ├── CONTRIBUTING.md ← Contribution guidelines
│   ├── PROJECT_SUMMARY.md ← Project overview
│   ├── CHANGELOG.md ← Version history
│   └── LICENSE ← MIT License
│
├── 🎨 Components (Fixed UI Library)
│   ├── ui/ ← 8 Deterministic Components
│   │   ├── Button.tsx ← Interactive buttons
│   │   ├── Card.tsx ← Content containers
│   │   ├── Input.tsx ← Form inputs
│   │   ├── Table.tsx ← Data tables
│   │   ├── Modal.tsx ← Overlay dialogs
│   │   ├── Sidebar.tsx ← Side navigation
│   │   ├── Navbar.tsx ← Top navigation
│   │   ├── Chart.tsx ← Data visualization
│   │   └── index.tsx ← Component exports & whitelist
│   │
│   └── layout/ ← Application Layout
│       ├── ChatPanel.tsx ← Left panel (user intent)
│       ├── CodePanel.tsx ← Middle panel (code editor)
│       └── PreviewPanel.tsx ← Right panel (live preview)
│
├── 🤖 AI Agent System
│   └── lib/
│       ├── agent/
│       │   ├── index.ts ← Agent orchestrator
│       │   ├── planner.ts ← Step 1: Planning
│       │   ├── generator.ts ← Step 2: Code generation
│       │   └── explainer.ts ← Step 3: Explanation
│       │
│       └── validation.ts ← Safety & validation layer
│
├── 📄 Pages (Next.js)
│   ├── index.tsx ← Main application page
│   ├── _app.tsx ← App wrapper
│   ├── _document.tsx ← HTML document
│   │
│   └── api/
│       └── generate.ts ← API endpoint for UI generation
│
├── 🎭 Types
│   └── agent.ts ← TypeScript type definitions
│
├── 🎨 Styles
│   └── globals.css ← Global styles (Tailwind)
│
├── ⚙️ Configuration Files
│   ├── package.json ← Dependencies & scripts
│   ├── package-lock.json ← Locked dependency versions
│   ├── tsconfig.json ← TypeScript configuration
│   ├── tailwind.config.ts ← Tailwind CSS configuration
│   ├── postcss.config.js ← PostCSS configuration
│   ├── next.config.js ← Next.js configuration
│   ├── .gitignore ← Git ignore rules
│   ├── .env.example ← Environment variable template
│   └── .env ← Your environment variables (add API key here)
│
├── 🚀 Setup Scripts
│   ├── setup.sh ← Bash setup script (Mac/Linux)
│   └── setup.ps1 ← PowerShell setup script (Windows)
│
└── 📦 Generated (After npm install or build)
    ├── node_modules/ ← Installed dependencies
    └── .next/ ← Next.js build output

```

## 📊 Statistics

- **Total Files**: 46
- **Components**: 8 (fixed library) + 3 (layout)
- **Documentation**: 12 comprehensive guides
- **Lines of Code**: ~3,000+
- **Lines of Documentation**: ~25,000+

## 🎯 Key Directories

### Must Read
- **Documentation/** - Start with START_HERE.md

### Core Code
- **components/ui/** - Fixed component library (DO NOT MODIFY)
- **lib/agent/** - Three-step AI agent system
- **pages/** - Application pages and API

### Configuration
- **.env** - Add your OpenAI API key here!

## 🔑 Important Files

### For Getting Started
1. **START_HERE.md** - Your first stop
2. **.env** - Add API key here
3. **package.json** - Dependencies

### For Understanding
1. **README.md** - Complete overview
2. **ARCHITECTURE.md** - Technical details
3. **lib/agent/index.ts** - Agent orchestrator

### For Usage
1. **EXAMPLES.md** - Usage examples
2. **pages/index.tsx** - Main app entry
3. **components/ui/index.tsx** - Component exports

### For Deployment
1. **DEPLOYMENT.md** - Deployment guides
2. **next.config.js** - Next.js config
3. **.env.example** - Env template

## 🏗️ Architecture Layers

```
┌─────────────────────────────────────┐
│     UI Layer (pages/index.tsx)      │
│  ┌───────┐ ┌───────┐ ┌──────────┐  │
│  │ Chat  │ │ Code  │ │ Preview  │  │
│  └───────┘ └───────┘ └──────────┘  │
└─────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────┐
│    API Layer (pages/api/generate)   │
└─────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────┐
│   Agent Layer (lib/agent/)          │
│  ┌────────┐ ┌──────────┐ ┌────────┐│
│  │Planner │→│Generator │→│Explain ││
│  └────────┘ └──────────┘ └────────┘│
└─────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────┐
│ Validation Layer (lib/validation)   │
└─────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────┐
│  Component Layer (components/ui/)   │
│   Button, Card, Input, Table,       │
│   Modal, Sidebar, Navbar, Chart     │
└─────────────────────────────────────┘
```

## 📝 File Purposes

### Components (components/)

**ui/** - Fixed component library
- Each file exports ONE component
- Deterministic styling (never changes)
- Full TypeScript typing
- No inline styles allowed
- Whitelist enforced

**layout/** - Application layout
- ChatPanel: User intent input + history
- CodePanel: Code editor + explanation
- PreviewPanel: Live UI rendering

### Agent System (lib/agent/)

**planner.ts**
- Interprets user intent
- Creates structured plan
- Selects components
- Outputs JSON plan

**generator.ts**
- Converts plan to code
- Uses only allowed components
- Handles modifications
- Outputs React code

**explainer.ts**
- Explains AI decisions
- Documents component choices
- Describes layout reasoning
- Outputs human-readable text

**index.ts**
- Orchestrates all steps
- Sequential execution
- Error handling
- Result aggregation

### Validation (lib/validation.ts)

- Input sanitization
- Component whitelist checking
- Security validation
- Error reporting

### Pages (pages/)

**index.tsx** - Main application
- Three-panel layout
- State management
- Version history
- Error handling

**api/generate.ts** - API endpoint
- Receives user intent
- Calls agent orchestrator
- Returns generated UI
- Error handling

## 🎨 Design Patterns

### Component Pattern
```typescript
Export interface Props {
  required: type;
  optional?: type;
}

Export const Component: React.FC<Props> = ({
  required,
  optional = default,
}) => {
  // Fixed styling logic
  return <element />;
};
```

### Agent Pattern
```typescript
async function step(input, context) {
  // Call OpenAI API
  // Validate output
  // Return structured result
}
```

## 🔍 Finding Things

### "Where is the component library?"
→ `components/ui/`

### "Where is the AI agent?"
→ `lib/agent/`

### "Where is validation?"
→ `lib/validation.ts`

### "Where is the main app?"
→ `pages/index.tsx`

### "Where are prompts?"
→ `lib/agent/*.ts` (PLANNER_PROMPT, GENERATOR_PROMPT, EXPLAINER_PROMPT)

### "Where is documentation?"
→ All `.md` files in root

## 💡 Pro Tips

1. **Start with documentation** before diving into code
2. **Read START_HERE.md first**
3. **Check EXAMPLES.md** for usage patterns
4. **Review ARCHITECTURE.md** to understand design
5. **Use SUBMISSION_CHECKLIST.md** before submitting

## ✨ Clean Architecture

- ✅ Clear separation of concerns
- ✅ Well-organized file structure
- ✅ Comprehensive documentation
- ✅ Type-safe TypeScript
- ✅ Maintainable and extensible

---

**Navigate with**: [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)  
**Start with**: [START_HERE.md](START_HERE.md)

Made with ❤️ for Ryze AI Assignment
