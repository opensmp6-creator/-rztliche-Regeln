export interface RuleItem {
  id: string;
  text: string;
  subPoints?: string[];
}

export interface PriorityItem {
  level: number;
  code: string;
  name: string;
  color: string;
  badgeBg: string;
  borderColor: string;
  textColor: string;
  description: string;
  examples: string;
  actionRequired: string;
}

export interface SanctionItem {
  id: string;
  infraction: string; // Verstoß
  penalty: string; // Mögliche Strafe
  severity: 'warning' | 'demotion' | 'suspension' | 'termination' | 'instant_termination';
  notes?: string;
}

export interface ParagraphSection {
  id: string;
  number: number;
  paragraphStr: string; // e.g. "§1"
  title: string;
  category: 'Grundlagen' | 'Einsatz' | 'Recht & Finanzen' | 'Fraktion & Disziplin' | 'Strafen';
  summary: string;
  iconName: string;
  rules: string[];
  specialType?: 'priority' | 'sanctions' | 'confidentiality' | 'closing' | 'vehicles' | 'treatment';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relevantParagraph: string;
}
