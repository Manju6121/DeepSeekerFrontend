export interface Asset {
  id: number;
  empireId: string;
  name: string;
  description: string;
  recommendedDescription?: string;
  status: string;
  capability?: string;
  recommendedCapability?: string;
  portfolio: string;
}

export interface EnrichDescription {
  id: number;
  empireId: string;
  name: string;
  originalDescription: string;
  recommendedDescription?: string;
  status: string;
}

export interface CapacityMapping {
  id: number;
  empireId: string;
  name: string;
  description: string;
  originalCapability?: string;
  recommendedCapability?: string;
}