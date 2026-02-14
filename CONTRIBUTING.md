# Contributing to AI UI Generator

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help maintain a positive community

## Getting Started

1. **Fork the repository**
   - Click "Fork" on GitHub
   - Clone your fork locally

2. **Set up development environment**
   ```bash
   git clone https://github.com/your-username/ai-ui-generator.git
   cd ai-ui-generator
   npm install
   cp .env.example .env
   # Add your OPENAI_API_KEY to .env
   npm run dev
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Guidelines

### Component Library

**CRITICAL**: The component library must remain deterministic.

✅ **Allowed Changes**:
- Bug fixes in components
- Performance improvements
- Accessibility enhancements
- Documentation updates

❌ **Not Allowed**:
- Changing component APIs
- Modifying default styles
- Adding dynamic theming
- Removing props

### AI Agent

When modifying the agent:

1. **Maintain separation**: Keep Planner, Generator, and Explainer distinct
2. **Test thoroughly**: Verify with multiple prompts
3. **Document prompts**: Add comments explaining prompt strategies
4. **Validate output**: Ensure component whitelist is enforced

### Code Style

- Use TypeScript for type safety
- Follow React best practices
- Use functional components
- Prefer hooks over class components
- Keep components small and focused

### File Organization

```
components/
  ui/          # Fixed components only
  layout/      # UI layout components
lib/
  agent/       # AI agent logic
  validation/  # Safety and validation
pages/
  api/         # API routes
  index.tsx    # Main app
```

## Testing

### Before Submitting

1. **Manual Testing**
   - Test UI generation
   - Test modifications
   - Test rollback
   - Test error handling

2. **Code Quality**
   ```bash
   npm run lint      # Check linting
   npm run build     # Test build
   ```

3. **Type Safety**
   - Ensure no TypeScript errors
   - Add types for new functions

## Submitting Changes

### Pull Request Process

1. **Update documentation**
   - Update README.md if needed
   - Add comments to complex code
   - Document new features

2. **Commit messages**
   - Use clear, descriptive messages
   - Follow conventional commits format:
   ```
   feat: add new component validation
   fix: resolve preview rendering issue
   docs: update deployment guide
   refactor: simplify planner logic
   ```

3. **Create pull request**
   - Provide clear description
   - Reference related issues
   - Add screenshots if UI changes
   - Request review

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How were these changes tested?

## Checklist
- [ ] Code follows project style
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings
- [ ] Tests added/updated
```

## Areas for Contribution

### High Priority

1. **Enhanced Validation**
   - Improve component whitelist checking
   - Add prop validation
   - Better error messages

2. **Testing**
   - Add unit tests
   - Add integration tests
   - Add E2E tests

3. **Performance**
   - Code splitting
   - Caching strategies
   - Optimize re-renders

### Medium Priority

4. **More Components**
   - Add Form components (Select, Checkbox)
   - Add Alert/Toast components
   - Add Layout components (Grid)

5. **UI Improvements**
   - Diff view for changes
   - Better code editor (Monaco)
   - Syntax highlighting

6. **Features**
   - Export functionality
   - Persistent storage
   - User authentication

### Documentation

7. **Tutorials**
   - Video tutorials
   - Example use cases
   - Best practices guide

8. **API Documentation**
   - Component API reference
   - Agent API documentation
   - Type documentation

## Component Addition Guidelines

If adding a new component to the fixed library:

1. **Proposal**: Open an issue first
2. **Design**: Ensure it's generic and reusable
3. **Deterministic**: Must have consistent behavior
4. **Props**: Well-defined TypeScript interface
5. **Styling**: Use only Tailwind utilities
6. **Documentation**: Add to README

### Component Template

```typescript
// Fixed Component Library - DO NOT MODIFY

export interface NewComponentProps {
  // Required props
  children: React.ReactNode;
  
  // Optional props with defaults
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

export const NewComponent: React.FC<NewComponentProps> = ({
  children,
  variant = 'primary',
  size = 'md',
}) => {
  // Component implementation
  return <div>{children}</div>;
};
```

## Agent Prompt Guidelines

When modifying agent prompts:

1. **Be Explicit**: Clear instructions
2. **Provide Examples**: Show desired output
3. **Enforce Constraints**: Repeat critical rules
4. **JSON Output**: Use structured outputs
5. **Test Extensively**: Try edge cases

### Prompt Template

```typescript
export const AGENT_PROMPT = `
You are a [role]. Your job is to [task].

Rules:
1. [Critical constraint]
2. [Important behavior]
3. [Output format]

Examples:
[Show examples]

Output format:
[JSON structure]
`;
```

## Issue Guidelines

### Reporting Bugs

```markdown
**Describe the bug**
Clear description of the issue

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 1.0.0]
```

### Feature Requests

```markdown
**Is your feature related to a problem?**
Description of the problem

**Describe the solution**
How should it work?

**Alternative solutions**
Other approaches considered

**Additional context**
Screenshots, examples, etc.
```

## Review Process

1. **Automated Checks**
   - Linting
   - Type checking
   - Build verification

2. **Code Review**
   - At least one maintainer approval
   - Address feedback
   - Iterate if needed

3. **Merge**
   - Squash and merge
   - Update changelog
   - Close related issues

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

## Questions?

- Open an issue for questions
- Join discussions on GitHub
- Contact: jayant@get-ryze.ai

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to AI UI Generator! 🎉
