# Architecture Deep Dive

This document provides a detailed explanation of the system architecture, design decisions, and implementation details.

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Client)                      │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │              React Application                    │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │   │
│  │  │  Chat    │  │   Code   │  │   Preview    │   │   │
│  │  │  Panel   │  │   Panel  │  │   Panel      │   │   │
│  │  └──────────┘  └──────────┘  └──────────────┘   │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          │
                          │ HTTP/REST
                          ▼
┌─────────────────────────────────────────────────────────┐
│                Next.js Server (Backend)                  │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │              API Routes                           │   │
│  │         POST /api/generate                        │   │
│  └──────────────────────────────────────────────────┘   │
│                          │                               │
│                          ▼                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │          Agent Orchestrator                       │   │
│  │                                                    │   │
│  │  ┌─────────┐  ┌──────────┐  ┌──────────────┐    │   │
│  │  │Planner  │→ │Generator │→ │ Explainer    │    │   │
│  │  └─────────┘  └──────────┘  └──────────────┘    │   │
│  │                                                    │   │
│  └──────────────────────────────────────────────────┘   │
│                          │                               │
│                          ▼                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │            Validation Layer                       │   │
│  │  - Component whitelist                            │   │
│  │  - Security checks                                │   │
│  │  - Input sanitization                             │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          │
                          │ HTTPS
                          ▼
┌─────────────────────────────────────────────────────────┐
│                   OpenAI API                             │
│                  (GPT-4 Turbo)                           │
└─────────────────────────────────────────────────────────┘
```

## Component Layer

### Fixed Component Library

**Design Philosophy:**
- **Deterministic**: Components always render the same way
- **Immutable**: Component implementation never changes
- **Composable**: Components can be combined in various ways
- **Typed**: Full TypeScript support

**Implementation Strategy:**

```typescript
// Each component follows this pattern:

export interface ComponentProps {
  // Required props
  children: React.ReactNode;
  
  // Optional props with sensible defaults
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;  // For layout only
}

export const Component: React.FC<ComponentProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}) => {
  // Fixed styling logic
  const styles = computeStyles(variant, size);
  
  return (
    <div className={`${baseStyles} ${styles} ${className}`}>
      {children}
    </div>
  );
};
```

**Why This Approach:**

1. **Predictability**: AI always gets the same component behavior
2. **Safety**: No way to inject custom CSS or behavior
3. **Consistency**: All generated UIs share visual language
4. **Debuggability**: Easy to trace issues to component or AI

### Component Composition

Components are designed to be nested:

```
Navbar
  └─ Button (actions)

Sidebar
  ├─ Logo
  └─ Navigation items

Card
  ├─ Title
  ├─ Content (can contain any components)
  └─ Footer (can contain buttons)
```

## AI Agent Layer

### Three-Step Pipeline

#### Why Three Steps?

**Alternative Considered**: Single-step generation

**Decision**: Multi-step for:
- Better reasoning transparency
- Incremental correctness verification
- Easier debugging
- Clear separation of concerns

### Step 1: Planner

**Role**: Strategic thinking layer

**Input:**
- User intent (natural language)
- Previous code (for modifications)
- Context (new vs modification)

**Process:**
1. Parse user intent
2. Identify required components
3. Determine layout structure
4. Create step-by-step plan
5. Validate component choices

**Output:**
```typescript
{
  layout: "Overall structure description",
  components: ["Component1", "Component2"],
  steps: [
    {
      step: 1,
      action: "What to do",
      component: "Which component",
      reasoning: "Why this choice"
    }
  ],
  reasoning: "Overall strategy"
}
```

**Prompt Engineering:**

Key techniques:
- Explicit constraint listing
- Component descriptions
- JSON schema enforcement
- Example-based learning

**Error Handling:**
- Validates component names against whitelist
- Rejects plans with unknown components
- Logs validation failures

### Step 2: Generator

**Role**: Tactical implementation layer

**Input:**
- Plan from Planner
- User intent (for context)
- Previous code (for modifications)

**Process:**
1. Interpret plan structure
2. Select appropriate components
3. Generate React JSX
4. Add necessary imports
5. Enforce code constraints

**Output:**
```typescript
{
  code: "import { ... } from '@/components/ui';\n\nconst GeneratedUI = () => { ... }",
  imports: ["Button", "Card"],
  components: ["Button", "Card"]
}
```

**Code Generation Strategy:**

Template structure:
```typescript
import { Component1, Component2 } from '@/components/ui';

const GeneratedUI = () => {
  // State management (if needed)
  const [state, setState] = useState(initial);
  
  // Event handlers
  const handleAction = () => { ... };
  
  // Render
  return (
    <div className="layout-classes">
      {/* Component composition */}
    </div>
  );
};
```

**Modification Handling:**

For incremental changes:
1. Parse existing code structure
2. Identify change locations
3. Generate targeted modifications
4. Preserve unchanged sections

**Why Not Full Context-Free Generation:**
- Maintains code structure
- Preserves variable names
- Reduces token usage
- Faster generation

### Step 3: Explainer

**Role**: Communication layer

**Input:**
- Plan from Planner
- Generated code
- User intent
- Modification flag

**Process:**
1. Analyze component choices
2. Explain layout decisions
3. Justify tradeoffs
4. Document modifications

**Output:**
```typescript
{
  overview: "High-level summary",
  decisions: [
    {
      component: "Button",
      reason: "Why used here"
    }
  ],
  layoutChoice: "Layout strategy explanation",
  modifications: ["change1", "change2"]  // If applicable
}
```

**Explanation Strategy:**

Focus on:
- **What**: What was built
- **Why**: Reasoning behind choices
- **How**: Layout and composition strategy
- **Changes**: What's different (modifications only)

## Validation Layer

### Multi-Level Validation

#### Level 1: Input Sanitization

```typescript
export function sanitizeInput(input: string): string {
  // Remove code injection patterns
  let sanitized = input.replace(/```/g, '');
  
  // Remove script tags
  sanitized = sanitized.replace(/<script/gi, '');
  
  // Remove javascript: protocol
  sanitized = sanitized.replace(/javascript:/gi, '');
  
  // Remove event handlers
  sanitized = sanitized.replace(/on\w+=/gi, '');
  
  // Limit length
 if (sanitized.length > 2000) {
    sanitized = sanitized.substring(0, 2000);
  }
  
  return sanitized;
}
```

#### Level 2: Component Validation

```typescript
export function validateComponents(code: string): ValidationResult {
  // Extract component usage via regex
  const pattern = /<([A-Z][a-zA-Z]*)/g;
  const used = extractComponents(code, pattern);
  
  // Check against whitelist
  const invalid = used.filter(c => !ALLOWED_COMPONENTS.includes(c));
  
  if (invalid.length > 0) {
    return {
      isValid: false,
      errors: [`Invalid components: ${invalid.join(', ')}`]
    };
  }
  
  // Check for inline styles
  if (code.includes('style={{')) {
    return {
      isValid: false,
      errors: ['Inline styles not allowed']
    };
  }
  
  return { isValid: true, errors: [] };
}
```

#### Level 3: Security Validation

```typescript
export function validateSecurity(code: string): ValidationResult {
  const errors = [];
  
  // Dangerous functions
  if (code.includes('eval(') || code.includes('Function(')) {
    errors.push('Code execution functions not allowed');
  }
  
  // XSS vectors
  if (code.includes('dangerouslySetInnerHTML')) {
    errors.push('dangerouslySetInnerHTML not allowed');
  }
  
  // Import validation
  if (code.match(/import.*from\s+['"](?!@\/components\/ui)/)) {
    errors.push('Only ui component imports allowed');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}
```

## Frontend Architecture

### State Management

**Approach**: React Hooks (no external state library)

**Why:**
- Simple use case
- No global state needed
- Version history fits in memory
- Easy to understand

**State Structure:**

```typescript
// In main page component
const [currentCode, setCurrentCode] = useState<string>('');
const [currentExplanation, setCurrentExplanation] = useState<string>('');
const [versions, setVersions] = useState<UIVersion[]>([]);
const [isGenerating, setIsGenerating] = useState(false);
const [error, setError] = useState<string>('');
```

### Data Flow

```
User Input (Chat Panel)
  │
  ▼
handleGenerate()
  │
  ├─ Set isGenerating = true
  ├─ Call API: POST /api/generate
  │   └─ Wait for response
  ├─ On success:
  │   ├─ Update currentCode
  │   ├─ Update currentExplanation
  │   └─ Add to versions[]
  └─ Set isGenerating = false
  
Version History (versions[])
  │
  ├─ Displayed in Chat Panel
  └─ Click to rollback
      └─ Load code and explanation from version
```

### Component Communication

**Pattern**: Props down, callbacks up

```
App (Parent)
  │
  ├─ ChatPanel
  │   └─ onGenerate(intent) ──┐
  │                            │
  ├─ CodePanel                 │
  │   └─ onCodeChange(code) ───┼─→ Parent handles
  │                            │
  └─ PreviewPanel              │
      └─ Reads code prop ──────┘
```

## Preview Rendering

### Safe Code Execution

**Challenge**: Execute user-generated code safely

**Solution**: Controlled Function constructor

```typescript
const RenderedUI = useMemo(() => {
  try {
    // Clean code
    const clean = cleanCode(code);
    
    // Create function with controlled scope
    const fn = new Function(
      'React',
      'useState',
      'useEffect',
      ...Object.keys(UI),
      clean
    );
    
    // Execute with dependencies
    const Component = fn(
      React,
      React.useState,
      React.useEffect,
      ...Object.values(UI)
    );
    
    return Component;
  } catch (error) {
    setError(error.message);
    return null;
  }
}, [code]);
```

**Security Considerations:**

✅ **Safe:**
- Controlled scope (only React + UI components)
- No access to window, document, or global
- Validated before execution
- Error boundaries

⚠️ **Still Vulnerable to:**
- Infinite loops (would freeze browser)
- Heavy computation (would slow browser)

**Future Improvement:**
- Use iframe sandbox
- Add execution timeout
- Monitor resource usage

## API Layer

### Request/Response Flow

**Request:**
```typescript
POST /api/generate
{
  userIntent: string;
  previousCode?: string;
}
```

**Processing:**
1. Validate request body
2. Check for API key
3. Run agent orchestrator
4. Validate generated code
5. Return result

**Response:**
```typescript
{
  plan: Plan;
  code: GeneratedCode;
  explanation: Explanation;
  timestamp: number;
}
```

**Error Handling:**
```typescript
try {
  const result = await runAgent(intent, prevCode, apiKey);
  res.status(200).json(result);
} catch (error) {
  console.error('API error:', error);
  res.status(500).json({
    error: error.message,
    details: error.toString()
  });
}
```

## Performance Considerations

### Current Performance

- **Generation Time**: 5-15 seconds (3 sequential API calls)
- **Code Size**: ~1-5KB per generation
- **Token Usage**: ~2000-4000 tokens total
- **Memory**: Versions stored in memory (< 1MB typically)

### Optimization Opportunities

1. **Parallel Agent Steps**
   - Currently: Planner → Generator → Explainer (sequential)
   - Could: Run Generator and Explainer in parallel
   - Savings: ~3-5 seconds

2. **Caching**
   - Cache common patterns
   - Reuse explanations for similar generations
   - Savings: ~50% for repeated patterns

3. **Streaming**
   - Stream code as generated
   - Show progress in real-time
   - UX improvement (no time savings)

4. **Code Splitting**
   - Load preview panel code on demand
   - Reduce initial bundle size
   - Faster initial load

## Scalability

### Current Limitations

- **No persistence**: All data in memory
- **Single user**: No multi-user support
- **No rate limiting**: Could be abused
- **Synchronous processing**: One request at a time

### Scaling Strategy

For production:

1. **Add Database**
   - PostgreSQL for persistence
   - Store users, projects, generations
   - Enable collaboration

2. **Add Queue**
   - Bull/Bee-Queue for job processing
   - Handle concurrent requests
   - Implement retries

3. **Add Cache**
   - Redis for caching
   - Cache common generations
   - Rate limiting storage

4. **Add Auth**
   - User authentication
   - API key per user
   - Usage tracking

## Testing Strategy

### Current Testing

Manual testing only:
- UI generation
- Modifications
- Rollback
- Error handling

### Recommended Testing

```
tests/
  ├─ unit/
  │   ├─ validation.test.ts
  │   ├─ planner.test.ts
  │   ├─ generator.test.ts
  │   └─ explainer.test.ts
  ├─ integration/
  │   ├─ api.test.ts
  │   └─ agent-flow.test.ts
  └─ e2e/
      ├─ generation.spec.ts
      ├─ modification.spec.ts
      └─ rollback.spec.ts
```

## Security Model

### Threat Model

**Threats:**
1. Prompt injection
2. Code injection
3. XSS in preview
4. API key exposure
5. Resource exhaustion

**Mitigations:**
1. Input sanitization
2. Component whitelist
3. Controlled execution
4. Environment variables
5. (Future) Rate limiting

### Security Checklist

- [x] Input sanitization
- [x] Component validation
- [x] No inline styles
- [x] No eval/Function in generated code
- [x] Environment variable for API key
- [ ] Rate limiting (not implemented)
- [ ] API key rotation (not implemented)
- [ ] User authentication (not implemented)

## Design Decisions

### Why Next.js?

**Pros:**
- Full-stack in one framework
- API routes built-in
- Easy deployment (Vercel)
- Good DX

**Alternatives considered:**
- React + Express: More boilerplate
- Remix: Less ecosystem support
- Pure React: Need separate backend

### Why OpenAI?

**Pros:**
- Best performance (GPT-4)
- JSON mode
- Reliable API
- Good documentation

**Alternatives considered:**
- Anthropic Claude: Great, but harder JSON support
- Open source models: Inconsistent quality
- Fine-tuned models: Overkill for prototype

### Why Three Steps?

**Pros:**
- Clear reasoning
- Easy debugging
- Incremental validation
- Explainability

**Alternatives considered:**
- Single step: Faster but less transparent
- Five steps: Too complex, slower
- Two steps: Skip explainer (less user-friendly)

---

This architecture balances **simplicity**, **safety**, and **functionality** for a time-boxed assignment while remaining extensible for future enhancements.
