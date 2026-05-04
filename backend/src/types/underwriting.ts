export interface Transaction {
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  balance: number;
}

export interface UnderwritingResult {
  decision: 'APPROVE' | 'REJECT' | 'REVIEW';
  credit_limit: number;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  confidence_score: number;
  reasons: string[];
}
