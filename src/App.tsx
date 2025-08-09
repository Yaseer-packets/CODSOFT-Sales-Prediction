import React, { useState, useEffect } from 'react';
import { TrendingUp, BarChart3, Target, Zap, Calendar, DollarSign } from 'lucide-react';
import PredictionForm from './components/PredictionForm';
import ResultsDisplay from './components/ResultsDisplay';
import ModelComparison from './components/ModelComparison';
import MetricsCard from './components/MetricsCard';
import { PredictionInputs, PredictionResult, ModelMetrics } from './types/prediction';
import { generatePredictions, calculateMetrics } from './utils/mlSimulator';

function App() {
  const [predictions, setPredictions] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [metrics] = useState<ModelMetrics>(calculateMetrics());

  const handlePrediction = async (inputs: PredictionInputs) => {
    setIsLoading(true);
    
    // Simulate ML model processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const result = generatePredictions(inputs);
    setPredictions(result);
    setIsLoading(false);
  };

  useEffect(() => {
    // Initialize with default prediction
    const defaultInputs: PredictionInputs = {
      advertisingBudget: 50000,
      productCategory: 'electronics',
      month: 6,
      quarter: 2,
      isHoliday: false,
      region: 'north',
      ageGroup: '25-34',
      incomeGroup: 'middle',
      discountPercent: 10,
      promotionalEvent: true,
      historicalSales: 120000
    };
    
    setTimeout(() => handlePrediction(defaultInputs), 1000);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Sales Prediction AI</h1>
                <p className="text-purple-200 text-sm">Advanced Machine Learning Sales Forecasting</p>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <MetricsCard
              title="Model Accuracy"
              value={`${(metrics.r2Score * 100).toFixed(1)}%`}
              icon={Target}
              color="from-green-500 to-emerald-600"
              description="R² Score"
            />
            <MetricsCard
              title="Mean Error"
              value={`$${metrics.mae.toLocaleString()}`}
              icon={BarChart3}
              color="from-blue-500 to-cyan-600"
              description="MAE"
            />
            <MetricsCard
              title="RMSE"
              value={`$${metrics.rmse.toLocaleString()}`}
              icon={Zap}
              color="from-purple-500 to-pink-600"
              description="Root Mean Square Error"
            />
            <MetricsCard
              title="Predictions Made"
              value="15,847"
              icon={Calendar}
              color="from-orange-500 to-red-600"
              description="This Month"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <DollarSign className="w-6 h-6 text-blue-400" />
                <h2 className="text-xl font-semibold text-white">Prediction Inputs</h2>
              </div>
              <PredictionForm onPredict={handlePrediction} isLoading={isLoading} />
            </div>

            {/* Results */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <h2 className="text-xl font-semibold text-white">Prediction Results</h2>
              </div>
              <ResultsDisplay predictions={predictions} isLoading={isLoading} />
            </div>
          </div>

          {/* Model Comparison */}
          <div className="mt-8">
            <ModelComparison predictions={predictions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;