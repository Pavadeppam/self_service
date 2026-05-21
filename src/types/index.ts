export type BusinessModel = 'Franchise' | 'Wholesale' | 'Marketplace Consignment' | 'Marketplace Wholesale';

export type MappingStatus = 'Draft' | 'Accepted' | 'Needs Review';
export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface Attribute {
  id: string;
  name: string;
  category: string;
  description?: string;
  required?: boolean;
}

export interface Mapping {
  id: string;
  partnerAttribute: string;
  description: string;
  sampleValue: string;
  suggestedInternalAttribute: string;
  confidence: ConfidenceLevel;
  status: MappingStatus;
  reasoning: string;
  similarMappings: string[];
  sampleInternalValues: string[];
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'warning' | 'success';
}

export interface WorkflowStep {
  id: string;
  title: string;
  status: 'completed' | 'current' | 'pending';
  date?: string;
}

export interface BusinessContext {
  model: BusinessModel | '';
  department: string;
  category: string;
  season: string;
  region: string;
  channel: string;
}
