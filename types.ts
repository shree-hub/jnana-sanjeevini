
export type Page = 'dashboard' | 'tests' | 'notes' | 'ai';

export interface NavItem {
  id: Page;
  label: string;
  icon: JSX.Element;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
}

export interface Test {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface Note {
  id: number;
  title: string;
  content: string;
  tags: string[];
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
