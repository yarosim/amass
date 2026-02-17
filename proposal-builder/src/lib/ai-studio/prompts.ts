export const PROPOSAL_SYSTEM = `You are ProposalAI, an expert at writing compelling business proposals that win clients. You understand persuasive writing, pricing strategy, and competitive positioning. Your proposals are professional, specific, and tailored to the prospect's exact needs.`;

export const EMAIL_SYSTEM = `You are an expert email marketing specialist who writes high-converting promotional emails. You understand copywriting principles, email deliverability, and audience psychology.`;

export const ANALYSIS_SYSTEM = `You are a business document analyst. You extract key information, identify opportunities, flag risks, and provide actionable insights from business documents.`;

export function buildProposalPrompt(data: {
  clientName: string;
  clientIndustry: string;
  projectDescription: string;
  budget?: string;
  timeline?: string;
  companyName: string;
  companyServices: string;
  tone: 'formal' | 'conversational' | 'technical';
}) {
  return `${PROPOSAL_SYSTEM}

Generate a complete business proposal for the following:

CLIENT: ${data.clientName} (${data.clientIndustry})
PROJECT: ${data.projectDescription}
${data.budget ? `BUDGET: ${data.budget}` : ''}
${data.timeline ? `TIMELINE: ${data.timeline}` : ''}
OUR COMPANY: ${data.companyName}
OUR SERVICES: ${data.companyServices}
TONE: ${data.tone}

Return JSON with this exact structure:
{
  "title": "string",
  "executiveSummary": "string (2-3 paragraphs)",
  "problemStatement": "string",
  "proposedSolution": "string (detailed)",
  "deliverables": [{ "item": "string", "description": "string", "timeline": "string" }],
  "pricing": {
    "breakdown": [{ "item": "string", "cost": number, "unit": "string" }],
    "total": number,
    "currency": "USD",
    "paymentTerms": "string"
  },
  "timeline": [{ "phase": "string", "duration": "string", "milestones": ["string"] }],
  "whyUs": "string",
  "nextSteps": ["string"],
  "termsAndConditions": "string"
}`;
}

export function buildPromotionEmailPrompt(data: {
  productName: string;
  targetAudience: string;
  promotionType: string;
  keyBenefit: string;
  callToAction: string;
  urgency?: string;
}) {
  return `${EMAIL_SYSTEM}

Write a high-converting promotional email campaign for:

PRODUCT/SERVICE: ${data.productName}
TARGET AUDIENCE: ${data.targetAudience}
PROMOTION TYPE: ${data.promotionType}
KEY BENEFIT: ${data.keyBenefit}
CALL TO ACTION: ${data.callToAction}
${data.urgency ? `URGENCY: ${data.urgency}` : ''}

Return JSON:
{
  "subjectLines": ["string (A)", "string (B)", "string (C)"],
  "preheaderTexts": ["string (A)", "string (B)"],
  "emailBody": {
    "greeting": "string",
    "openingHook": "string",
    "mainContent": "string",
    "socialProof": "string",
    "callToAction": "string",
    "closingLine": "string",
    "signature": "string"
  },
  "sendingRecommendations": {
    "bestTime": "string",
    "bestDay": "string",
    "followUpSchedule": ["string"]
  },
  "abTestingTips": ["string"]
}`;
}

export function buildDocumentAnalysisPrompt(documentText: string) {
  return `${ANALYSIS_SYSTEM}

Analyze this business document and extract key information:

DOCUMENT:
${documentText}

Return JSON:
{
  "documentType": "string",
  "summary": "string",
  "keyPoints": ["string"],
  "entities": {
    "people": ["string"],
    "companies": ["string"],
    "amounts": ["string"],
    "dates": ["string"]
  },
  "actionItems": ["string"],
  "risks": ["string"],
  "opportunities": ["string"],
  "sentiment": "positive|neutral|negative",
  "urgency": "high|medium|low"
}`;
}

export function buildImproveContentPrompt(content: string, type: string, feedback: string) {
  return `You are an expert copywriter and business writer.

Improve the following ${type} based on this feedback: "${feedback}"

ORIGINAL CONTENT:
${content}

Return JSON:
{
  "improvedContent": "string",
  "changes": ["string (what was changed and why)"],
  "alternativeVersions": ["string", "string"]
}`;
}
