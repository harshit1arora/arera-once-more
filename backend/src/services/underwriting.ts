import { Transaction, UnderwritingResult } from '../types/underwriting';

/**
 * Analyzes the cashflow patterns from a list of transactions.
 * Calculates key metrics like average monthly income, expense ratio, and consistency.
 */
export const analyzeCashflow = (transactions: Transaction[]) => {
  const monthlyIncomes: Record<string, number> = {};
  let totalIncome = 0;
  let totalExpenses = 0;
  let minBalance = Infinity;
  let sumBalance = 0;

  transactions.forEach(t => {
    const month = t.date.substring(0, 7); // Format: YYYY-MM
    if (t.type === 'credit') {
      monthlyIncomes[month] = (monthlyIncomes[month] || 0) + t.amount;
      totalIncome += t.amount;
    } else {
      totalExpenses += t.amount;
    }
    minBalance = Math.min(minBalance, t.balance);
    sumBalance += t.balance;
  });

  const months = Object.keys(monthlyIncomes);
  const avgMonthlyIncome = months.length > 0 ? totalIncome / months.length : 0;
  
  // Consistency: How many months have income vs how many months are in the dataset
  const incomeConsistency = months.length >= 3 ? 1.0 : (months.length / 3);
  
  const avgBalance = transactions.length > 0 ? sumBalance / transactions.length : 0;
  const expenseRatio = totalIncome > 0 ? totalExpenses / totalIncome : 1.0;

  return {
    avgMonthlyIncome,
    incomeConsistency,
    avgBalance,
    expenseRatio,
    minBalance,
    totalIncome,
    totalExpenses,
    periodMonths: months.length
  };
};

/**
 * Detects specific risk signals that might not be captured by high-level cashflow analysis.
 */
export const detectRiskSignals = (transactions: Transaction[]) => {
  const signals = {
    lowBalanceFrequency: 0,
    loanEMIPatterns: [] as string[],
    highWithdrawals: [] as number[],
    salaryIrregularity: false
  };

  const lowBalanceThreshold = 2000;
  
  transactions.forEach(t => {
    // 1. Check for frequent low balance
    if (t.balance < lowBalanceThreshold) {
      signals.lowBalanceFrequency++;
    }

    // 2. Identify EMI/Loan patterns in descriptions
    const desc = t.description.toUpperCase();
    if (t.type === 'debit' && (desc.includes('EMI') || desc.includes('LOAN') || desc.includes('FINANCE') || desc.includes('BAJAJ'))) {
      if (!signals.loanEMIPatterns.includes(t.description)) {
        signals.loanEMIPatterns.push(t.description);
      }
    }

    // 3. Flag high individual withdrawals (> 50k)
    if (t.type === 'debit' && t.amount > 50000) {
      signals.highWithdrawals.push(t.amount);
    }
  });

  return signals;
};

/**
 * Deterministic decision engine for loan underwriting.
 * Uses rules based on cashflow and risk signals to return a structured decision.
 */
export const makeDecision = (cashflow: any, riskSignals: any): UnderwritingResult => {
  const reasons: string[] = [];
  let decision: 'APPROVE' | 'REJECT' | 'REVIEW' = 'REVIEW';
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'MEDIUM';
  let confidenceScore = 90;

  // RULE 1: Minimum Income Requirement
  if (cashflow.avgMonthlyIncome < 20000) {
    decision = 'REJECT';
    reasons.push('Average monthly income < ₹20,000 (Minimum requirement not met)');
  } else {
    reasons.push(`Stable average income of ₹${Math.round(cashflow.avgMonthlyIncome).toLocaleString()}`);
  }

  // RULE 2: Expense Ratio
  if (cashflow.expenseRatio > 0.85) {
    riskLevel = 'HIGH';
    reasons.push(`High expense ratio of ${(cashflow.expenseRatio * 100).toFixed(1)}% indicates low disposable income`);
    if (decision !== 'REJECT') decision = 'REVIEW';
  } else if (cashflow.expenseRatio < 0.6) {
    reasons.push(`Healthy expense ratio of ${(cashflow.expenseRatio * 100).toFixed(1)}%`);
  }

  // RULE 3: Low Balance Frequency
  if (riskSignals.lowBalanceFrequency > 4) {
    decision = 'REJECT';
    reasons.push(`Frequent low balance detected (${riskSignals.lowBalanceFrequency} instances below ₹2,000)`);
    riskLevel = 'HIGH';
  }

  // RULE 4: Income Consistency
  if (cashflow.incomeConsistency < 0.6) {
    reasons.push('Irregular income patterns detected over the analyzed period');
    if (decision !== 'REJECT') decision = 'REVIEW';
    riskLevel = 'MEDIUM';
  }

  // RULE 5: Final Approval Conditions
  if (
    decision !== 'REJECT' && 
    cashflow.avgMonthlyIncome >= 35000 && 
    cashflow.expenseRatio < 0.75 && 
    riskSignals.lowBalanceFrequency <= 1 &&
    cashflow.periodMonths >= 3
  ) {
    decision = 'APPROVE';
    riskLevel = 'LOW';
    reasons.push('Strong cashflow with low volatility and consistent income');
  }

  // Credit Limit Calculation (Simple multiplier based on income and risk)
  let creditLimit = 0;
  if (decision === 'APPROVE') {
    creditLimit = cashflow.avgMonthlyIncome * 3;
  } else if (decision === 'REVIEW') {
    creditLimit = cashflow.avgMonthlyIncome * 1.2;
  }

  // Adjust confidence based on data points
  if (cashflow.periodMonths < 3) {
    confidenceScore -= 20;
    reasons.push('Limited transaction history (less than 3 months analyzed)');
  }

  return {
    decision,
    credit_limit: Math.round(creditLimit / 100) * 100, // Round to nearest 100
    risk_level: riskLevel,
    confidence_score: Math.max(0, Math.min(100, confidenceScore)),
    reasons
  };
};
