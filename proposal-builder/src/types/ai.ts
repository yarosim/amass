export interface ProposalGenerationInput {
  clientName: string;
  clientIndustry: string;
  projectDescription: string;
  budget?: string;
  timeline?: string;
  companyName: string;
  companyServices: string;
  tone: 'formal' | 'conversational' | 'technical';
}

export interface EmailGenerationInput {
  productName: string;
  targetAudience: string;
  promotionType: string;
  keyBenefit: string;
  callToAction: string;
  urgency?: string;
}

export interface GeneratedEmail {
  subjectLines: string[];
  preheaderTexts: string[];
  emailBody: {
    greeting: string;
    openingHook: string;
    mainContent: string;
    socialProof: string;
    callToAction: string;
    closingLine: string;
    signature: string;
  };
  sendingRecommendations: {
    bestTime: string;
    bestDay: string;
    followUpSchedule: string[];
  };
  abTestingTips: string[];
}

export interface DocumentAnalysis {
  documentType: string;
  summary: string;
  keyPoints: string[];
  entities: {
    people: string[];
    companies: string[];
    amounts: string[];
    dates: string[];
  };
  actionItems: string[];
  risks: string[];
  opportunities: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  urgency: 'high' | 'medium' | 'low';
}

export interface AIUsageStats {
  used: number;
  limit: number;
  plan: string;
  resetAt: string;
}
