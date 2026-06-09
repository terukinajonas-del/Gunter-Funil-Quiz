export interface Option {
  id: 'A' | 'B' | 'C';
  text: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Lead {
  email: string;
  answers: { [questionId: number]: 'A' | 'B' | 'C' };
  status: string;
  submittedAt: string;
}

export interface DiagnosticResult {
  score: number;
  riskLevel: 'Baixo' | 'Moderado' | 'Crítico';
  riskTitle: string;
  badgeColor: string;
  cltAnalysis: string;
  solutionIntro: string;
}
