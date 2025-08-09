import React from 'react';
import { TrendingUp, Brain, Zap, Target } from 'lucide-react';
import { PredictionResult } from '../types/prediction';

interface Props {
  predictions: PredictionResult | null;
  isLoading: boolean;
}

const ResultsDisplay: React.FC<Props> = ({ predictions, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-purple-200">Training models and generating predictions...</p>
        </div>
      </div>
    );
  }

  if (!predictions) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Brain className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <p className="text-purple-200">Waiting for prediction inputs...</p>
        </div>
      </div>
    );
  }

  const models = [
    { ...predictions.linearRegression, icon: TrendingUp },
    { ...predictions.randomForest, icon: Target },
    { ...predictions.xgBoost, icon: Zap },
    { ...predictions.ensemble, icon: Brain }
  ];

  return (
    <div className="space-y-6">
      {/* Model Predictions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {models.map((model, index) => {
          const Icon = model.icon;
          return (
            <div
              key={model.name}
              className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`p-1.5 rounded-lg ${model.color}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-purple-200">{model.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm text-purple-300">{model.confidence}% confidence</div>
                </div>
              </div>
              <div className="text-2xl font-bold text-white">
                ${model.value.toLocaleString()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Factor Analysis */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <h3 className="text-lg font-semibold text-white mb-4">Prediction Factors</h3>
        <div className="space-y-3">
          {Object.entries(predictions.factors).map(([factor, impact]) => (
            <div key={factor} className="flex items-center justify-between">
              <span className="text-purple-200 capitalize">
                {factor === 'advertising' ? 'Advertising Impact' :
                 factor === 'seasonality' ? 'Seasonal Trends' :
                 factor === 'promotion' ? 'Promotional Events' :
                 'Demographics'}
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-white/10 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      impact > 0.7 ? 'bg-green-500' :
                      impact > 0.4 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.abs(impact) * 100}%` }}
                  ></div>
                </div>
                <span className={`text-sm font-medium ${
                  impact > 0.7 ? 'text-green-400' :
                  impact > 0.4 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {(impact * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-400/30 rounded-xl p-4">
        <h4 className="text-white font-semibold mb-2">AI Recommendation</h4>
        <p className="text-purple-200 text-sm">
          Based on the ensemble model prediction of <strong>${predictions.ensemble.value.toLocaleString()}</strong>, 
          consider {predictions.ensemble.value > 150000 ? 'increasing inventory' : 'optimizing marketing spend'} 
          for this period. The model shows {predictions.ensemble.confidence}% confidence in this prediction.
        </p>
      </div>
    </div>
  );
};

export default ResultsDisplay;