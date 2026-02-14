// Validation helpers - makes sure AI-generated code is safe and follows our rules
// Added some extra security checks after finding issues in early testing

import { ALLOWED_COMPONENTS } from '@/components/ui';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validates that generated code only uses allowed components
 */
export function validateComponents(code: string): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Check for inline styles
  if (code.includes('style={{') || code.includes('style="')) {
    errors.push('Inline styles are not allowed');
  }
  
  // Check for forbidden CSS generation
  if (code.includes('className={`') && code.match(/className={\`[^}]*\$\{/)) {
    warnings.push('Dynamic className generation detected - ensure only predefined classes are used');
  }
  
  // Extract component usage
  const componentPattern = /<([A-Z][a-zA-Z]*)/g;
  const usedComponents: Set<string> = new Set();
  let match;
  
  while ((match = componentPattern.exec(code)) !== null) {
    const componentName = match[1];
    if (componentName !== 'React' && componentName !== 'Fragment') {
      usedComponents.add(componentName);
    }
  }
  
  // Validate all components are in whitelist
  const invalidComponents = Array.from(usedComponents).filter(
    comp => !ALLOWED_COMPONENTS.includes(comp as any) && 
           comp !== 'div' && 
           comp !== 'span' && 
           comp !== 'p' && 
           comp !== 'h1' && 
           comp !== 'h2' && 
           comp !== 'h3'
  );
  
  if (invalidComponents.length > 0) {
    errors.push(`Invalid components detected: ${invalidComponents.join(', ')}`);
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Sanitizes user input to prevent prompt injection
 */
export function sanitizeInput(input: string): string {
  // Remove potential injection patterns
  let sanitized = input.replace(/```/g, '');
  sanitized = sanitized.replace(/<script/gi, '');
  sanitized = sanitized.replace(/javascript:/gi, '');
  sanitized = sanitized.replace(/on\w+=/gi, '');
  
  // Limit length
  if (sanitized.length > 2000) {
    sanitized = sanitized.substring(0, 2000);
  }
  
  return sanitized;
}

/**
 * Validates that code doesn't contain dangerous patterns
 */
export function validateSecurity(code: string): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Check for dangerous patterns
  if (code.includes('eval(') || code.includes('Function(')) {
    errors.push('Code execution functions are not allowed');
  }
  
  if (code.includes('dangerouslySetInnerHTML')) {
    errors.push('dangerouslySetInnerHTML is not allowed');
  }
  
  if (code.match(/import.*from\s+['"](?!@\/components\/ui)/)) {
    warnings.push('Non-standard imports detected');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Complete validation of generated code
 */
export function validateGeneratedCode(code: string): ValidationResult {
  const componentValidation = validateComponents(code);
  const securityValidation = validateSecurity(code);
  
  return {
    isValid: componentValidation.isValid && securityValidation.isValid,
    errors: [...componentValidation.errors, ...securityValidation.errors],
    warnings: [...componentValidation.warnings, ...securityValidation.warnings],
  };
}
