
export enum AgentType {
  ROOFING_CLAIMS = 'ROOFING_CLAIMS',
  MEDGEMMA_TCM = 'MEDGEMMA_TCM',
  BUILDER_ENGINE = 'BUILDER_ENGINE'
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface ClaimRecord {
  claimNumber: string;
  insuredName: string;
  policyType: string;
  lossDate: string;
  propertyAddress: string;
  estimatedValue: number;
}

export interface TCMResult {
  spleenHealth: number;
  digestiveHealth: number;
  kidneyHealth: number;
  liverHealth: number;
  recommendations: string[];
}
