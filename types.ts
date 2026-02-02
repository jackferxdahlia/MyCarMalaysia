export interface CarRecommendation {
  make: string;
  model: string;
  variant: string;
  estimatedPrice: number;
  monthlyInstallment: number;
  estimatedFuelCost: number;
  estimatedMaintenanceCost: number;
  insuranceAndRoadTaxMonthly: number;
  totalMonthlyCost: number;
  affordabilityScore: number; // 1-100
  reasoning: string;
}

export interface UserProfile {
  salary: number;
  preferences: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}