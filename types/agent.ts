// Type definitions for the AI agent system

export interface UIGenerationRequest {
  userIntent: string;
  previousCode?: string;
  isModification?: boolean;
}

export interface PlanStep {
  step: number;
  action: string;
  component: string;
  reasoning: string;
}

export interface Plan {
  layout: string;
  components: string[];
  steps: PlanStep[];
  reasoning: string;
}

export interface GeneratedCode {
  code: string;
  imports: string[];
  components: string[];
}

export interface Explanation {
  overview: string;
  decisions: {
    component: string;
    reason: string;
  }[];
  layoutChoice: string;
  modifications?: string[];
}

export interface AgentResult {
  plan: Plan;
  code: GeneratedCode;
  explanation: Explanation;
  timestamp: number;
}

export interface UIVersion {
  id: string;
  code: string;
  userIntent: string;
  explanation: Explanation;
  timestamp: number;
}
