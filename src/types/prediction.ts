export interface PredictionInputs {
  advertisingBudget: number;
  productCategory: string;
  month: number;
  quarter: number;
  isHoliday: boolean;
  region: string;
  ageGroup: string;
  incomeGroup: string;
  discountPercent: number;
  promotionalEvent: boolean;
  historicalSales: number;
}

export interface ModelPrediction {
  name: string;
  value: number;
  confidence: number;
  color: string;
}

export interface PredictionResult {
  linearRegression: ModelPrediction;
  randomForest: ModelPrediction;
  xgBoost: ModelPrediction;
  ensemble: ModelPrediction;
  factors: {
    seasonality: number;
    advertising: number;
    promotion: number;
    demographics: number;
  };
}

export interface ModelMetrics {
  r2Score: number;
  mae: number;
  rmse: number;
  crossValidationScore: number;
}