import { Router, Response, Request } from 'express';
import { analyzeCashflow, detectRiskSignals, makeDecision } from '../services/underwriting';
import { db } from '../config/firebase';
import { Transaction } from '../types/underwriting';

const router = Router();

/**
 * Middleware: x-api-key authentication for NBFC Infrastructure API.
 */
const authenticateNBFCKey = async (req: any, res: Response, next: any) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({ error: 'Missing x-api-key header' });
  }

  // Production: In a real system, we would query the db for valid API keys.
  // For this MVP demo, we'll allow a specific demo key.
  if (apiKey === 'arera_demo_key_2024') {
    req.orgId = 'demo-nbfc-org';
    return next();
  }

  return res.status(401).json({ error: 'Unauthorized: Invalid x-api-key' });
};

/**
 * POST /analyze
 * Accepts raw transaction JSON and returns an underwriting decision.
 */
router.post('/analyze', authenticateNBFCKey, async (req: any, res: Response) => {
  try {
    const transactions: Transaction[] = req.body.transactions;

    if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
      return res.status(400).json({ 
        error: 'Invalid input: transactions must be a non-empty array',
        format_required: [
          { "date": "YYYY-MM-DD", "description": "string", "amount": 0, "type": "credit|debit", "balance": 0 }
        ]
      });
    }

    // 1. Processing Engine
    const cashflowMetrics = analyzeCashflow(transactions);
    const riskSignals = detectRiskSignals(transactions);

    // 2. Decision Engine
    const result = makeDecision(cashflowMetrics, riskSignals);

    // 3. Database Persistence
    const logRef = await db.collection('underwriting_requests').add({
      orgId: req.orgId,
      timestamp: new Date(),
      transactionCount: transactions.length,
      decision: result.decision,
      riskLevel: result.risk_level,
      creditLimit: result.credit_limit,
      reasons: result.reasons,
      metrics: cashflowMetrics
    });

    // 4. Return Structured Output
    res.status(200).json({
      request_id: logRef.id,
      ...result,
      analysis_metadata: {
        avg_monthly_income: cashflowMetrics.avgMonthlyIncome,
        expense_ratio: cashflowMetrics.expenseRatio,
        period_analyzed_months: cashflowMetrics.periodMonths
      }
    });

  } catch (error) {
    console.error('Underwriting Analysis Error:', error);
    res.status(500).json({ error: 'Internal server error during analysis' });
  }
});

/**
 * POST /upload
 * Accepts PDF and simulates parsing to structured transactions.
 */
router.post('/upload', authenticateNBFCKey, async (req: any, res: Response) => {
  try {
    // In a real implementation, we would use a PDF parsing library here.
    // For the MVP, we simulate a successful extraction.
    
    const simulatedTransactions: Transaction[] = [
      { "date": "2024-03-01", "description": "Salary Credit", "amount": 75000, "type": "credit", "balance": 82000 },
      { "date": "2024-03-05", "description": "Rent Payment", "amount": 20000, "type": "debit", "balance": 62000 },
      { "date": "2024-03-10", "description": "Electricity Bill", "amount": 3500, "type": "debit", "balance": 58500 },
      { "date": "2024-03-15", "description": "Amazon Purchase", "amount": 4200, "type": "debit", "balance": 54300 },
      { "date": "2024-03-25", "description": "Zomato", "amount": 850, "type": "debit", "balance": 53450 },
    ];

    const cashflow = analyzeCashflow(simulatedTransactions);
    const signals = detectRiskSignals(simulatedTransactions);
    const result = makeDecision(cashflow, signals);

    res.status(200).json({
      message: "PDF statement processed successfully (Simulated Extraction)",
      extracted_count: simulatedTransactions.length,
      underwriting_result: result
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process statement upload' });
  }
});

export default router;
