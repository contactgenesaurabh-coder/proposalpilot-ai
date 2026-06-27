export interface FundingCall {
  id: string;
  agency: string;
  title: string;
  deadline: string;
  budgetLimit: string;
  description: string;
  priorityAreas: string[];
  eligibility: string;
  officialLink?: string;
  bookmarked?: boolean;
}

export interface ProposalSectionTemplate {
  id: string;
  title: string;
  wordLimit: number;
  description: string;
}

export interface ProposalTemplate {
  id: string;
  name: string;
  description: string;
  agency: string;
  sections: ProposalSectionTemplate[];
}

export interface TitleSuggestion {
  title: string;
  category: string;
  scores: {
    innovation: number;
    relevance: number;
    competitiveness: number;
  };
  rationale: string;
}

export interface Citation {
  id: string;
  authors: string;
  year: string;
  title: string;
  journal: string;
  volume: string;
  doi: string;
  pmid?: string;
  style: 'Vancouver' | 'APA' | 'Harvard' | 'Nature' | 'IEEE';
  verified: boolean;
  citationCount?: number;
  openAccess?: boolean;
  crossrefUrl?: string;
  pubmedUrl?: string;
}

export interface ProposalDraft {
  id: string;
  templateId: string;
  title: string;
  agency: string;
  discipline: string;
  abstract: string;
  sections: Record<string, string>;
  citations: Citation[];
  budget: {
    manpower: number;
    equipment: number;
    consumables: number;
    travel: number;
    contingency: number;
  };
  duration: number;
  createdAt: string;
  updatedAt: string;
  progress: number;
}

export interface QualityAssessment {
  overallScore: number;
  novelty: number;
  feasibility: number;
  rigor: number;
  priorities: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  successProbability: number;
  sectionScores?: Record<string, number>;
}

export interface PeerReview {
  reviewerType: string;
  majorComments: string[];
  minorComments: string[];
  strengths: string[];
  weaknesses: string[];
  suggestedRevisions: string[];
  fundingLikelihood: number;
}

export interface User {
  email: string;
  tier: 'free' | 'pro' | 'admin';
  isAdmin: boolean;
  usage: {
    proposalsCreated: number;
    aiRequestsToday: number;
    aiRequestsMonth: number;
    citationsSearchedToday: number;
    uploadsToday: number;
    lastResetDate: string;
  };
}

export interface UsageLimits {
  maxProposals: number;
  maxAiRequestsPerDay: number;
  maxUploadsPerDay: number;
  maxCitationsPerDay: number;
  allowExports: boolean;
  allowCollaboration: boolean;
  allowPeerReview: boolean;
  watermarkExports: boolean;
}

export const ADMIN_EMAILS = [
  'contactgenesaurabh@gmail.com',
  'saurabhshukla@kgmcindia.edu'
];

export const FREE_TIER_LIMITS: UsageLimits = {
  maxProposals: 3,
  maxAiRequestsPerDay: 20,
  maxUploadsPerDay: 2,
  maxCitationsPerDay: 100,
  allowExports: true,
  allowCollaboration: false,
  allowPeerReview: false,
  watermarkExports: true
};

export const PRO_TIER_LIMITS: UsageLimits = {
  maxProposals: 50,
  maxAiRequestsPerDay: 200,
  maxUploadsPerDay: 20,
  maxCitationsPerDay: 1000,
  allowExports: true,
  allowCollaboration: true,
  allowPeerReview: true,
  watermarkExports: false
};

export const ADMIN_TIER_LIMITS: UsageLimits = {
  maxProposals: 9999,
  maxAiRequestsPerDay: 9999,
  maxUploadsPerDay: 9999,
  maxCitationsPerDay: 9999,
  allowExports: true,
  allowCollaboration: true,
  allowPeerReview: true,
  watermarkExports: false
};