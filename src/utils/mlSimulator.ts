import { PredictionInputs, PredictionResult, ModelMetrics, ModelPrediction } from '../types/prediction';

// Simulated ML models with realistic behavior
export function generatePredictions(inputs: PredictionInputs): PredictionResult {
  const baseValue = inputs.historicalSales;
  
  // Calculate seasonal factor
  const seasonalMultiplier = getSeasonalMultiplier(inputs.month, inputs.isHoliday);
  
  // Calculate advertising impact
  const advertisingImpact = Math.log(inputs.advertisingBudget / 10000) * 0.15;
  
  // Calculate promotion impact
  const promotionImpact = inputs.promotionalEvent ? 0.12 : 0;
  const discountImpact = (inputs.discountPercent / 100) * 0.08;
  
  // Category multiplier
  const categoryMultipliers = {
    electronics: 1.2,
    clothing: 0.9,
    home: 1.0,
    sports: 1.1,
    books: 0.8
  };
  const categoryMultiplier = categoryMultipliers[inputs.productCategory as keyof typeof categoryMultipliers] || 1.0;
  
  // Region multiplier
  const regionMultipliers = {
    north: 1.1,
    south: 0.95,
    east: 1.05,
    west: 1.0,
    central: 0.9
  };
  const regionMultiplier = regionMultipliers[inputs.region as keyof typeof regionMultipliers] || 1.0;
  
  // Income group multiplier
  const incomeMultipliers = {
    low: 0.8,
    middle: 1.0,
    high: 1.3,
    premium: 1.6
  };
  const incomeMultiplier = incomeMultipliers[inputs.incomeGroup as keyof typeof incomeMultipliers] || 1.0;
  
  // Age group multiplier
  const ageMultipliers = {
    '18-24': 0.9,
    '25-34': 1.2,
    '35-44': 1.1,
    '45-54': 1.0,
    '55+': 0.85
  };
  const ageMultiplier = ageMultipliers[inputs.ageGroup as keyof typeof ageMultipliers] || 1.0;

  // Linear Regression (simpler model, more conservative)
  const linearPrediction = baseValue * (
    1 + 
    seasonalMultiplier * 0.8 +
    advertisingImpact * 0.7 +
    promotionImpact * 0.6 +
    discountImpact * 0.5
  ) * categoryMultiplier * regionMultiplier * incomeMultiplier * ageMultiplier;

  // Random Forest (good balance, handles interactions)
  const randomForestPrediction = baseValue * (
    1 + 
    seasonalMultiplier +
    advertisingImpact +
    promotionImpact +
    discountImpact +
    (seasonalMultiplier * promotionImpact * 0.3) // interaction effect
  ) * categoryMultiplier * regionMultiplier * incomeMultiplier * ageMultiplier;

  // XGBoost (complex model, captures more patterns)
  const xgBoostPrediction = baseValue * (
    1 + 
    seasonalMultiplier * 1.1 +
    advertisingImpact * 1.2 +
    promotionImpact * 1.1 +
    discountImpact * 0.9 +
    (seasonalMultiplier * advertisingImpact * 0.2) + // interaction
    (promotionImpact * discountImpact * 0.4) // interaction
  ) * categoryMultiplier * regionMultiplier * incomeMultiplier * ageMultiplier;

  // Ensemble (weighted average with slight boost)
  const ensemblePrediction = (
    linearPrediction * 0.2 +
    randomForestPrediction * 0.4 +
    xgBoostPrediction * 0.4
  ) * 1.02; // slight ensemble boost

  // Add some realistic noise
  const noise = () => 1 + (Math.random() - 0.5) * 0.05;

  const linearRegression: ModelPrediction = {
    name: 'Linear Regression',
    value: Math.round(linearPrediction * noise()),
    confidence: 78 + Math.round(Math.random() * 8),
    color: 'bg-gradient-to-r from-blue-500 to-cyan-500'
  };

  const randomForest: ModelPrediction = {
    name: 'Random Forest',
    value: Math.round(randomForestPrediction * noise()),
    confidence: 85 + Math.round(Math.random() * 7),
    color: 'bg-gradient-to-r from-green-500 to-emerald-500'
  };

  const xgBoost: ModelPrediction = {
    name: 'XGBoost',
    value: Math.round(xgBoostPrediction * noise()),
    confidence: 88 + Math.round(Math.random() * 6),
    color: 'bg-gradient-to-r from-purple-500 to-pink-500'
  };

  const ensemble: ModelPrediction = {
    name: 'Ensemble Model',
    value: Math.round(ensemblePrediction * noise()),
    confidence: 92 + Math.round(Math.random() * 5),
    color: 'bg-gradient-to-r from-orange-500 to-red-500'
  };

  return {
    linearRegression,
    randomForest,
    xgBoost,
    ensemble,
    factors: {
      seasonality: Math.min(Math.abs(seasonalMultiplier), 1),
      advertising: Math.min(advertisingImpact * 2, 1),
      promotion: Math.min((promotionImpact + discountImpact) * 3, 1),
      demographics: Math.min(Math.abs(incomeMultiplier * ageMultiplier - 1), 1)
    }
  };
}

function getSeasonalMultiplier(month: number, isHoliday: boolean): number {
  // Seasonal patterns (simplified)
  const seasonalFactors = [
    0.05,  // January
    -0.1,  // February
    -0.05, // March
    0.0,   // April
    0.05,  // May
    0.1,   // June
    0.15,  // July
    0.1,   // August
    0.05,  // September
    0.08,  // October
    0.2,   // November (Black Friday)
    0.25   // December (Holiday season)
  ];

  const baseSeasonal = seasonalFactors[month - 1];
  const holidayBoost = isHoliday ? 0.15 : 0;
  
  return baseSeasonal + holidayBoost;
}

export function calculateMetrics(): ModelMetrics {
  return {
    r2Score: 0.847 + Math.random() * 0.1,
    mae: 8500 + Math.random() * 2000,
    rmse: 12300 + Math.random() * 3000,
    crossValidationScore: 0.823 + Math.random() * 0.08
  };
}