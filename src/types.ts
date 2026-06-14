export interface SimulationResult {
  growthTenYears: number;
  taxSavingsEstimated: number;
  riskScore: 'Baixo' | 'Moderado' | 'Alto';
  recommendedStructure: string;
  offshoreYield: number;
  privateEquityYield: number;
}

export interface ClientProfile {
  id: string;
  category: 'Empresário' | 'Família' | 'C-Level';
  title: string;
  text: string;
  quoteBy: string;
  quoteRole: string;
  patrimonyRange: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  imageUrl: string;
}
