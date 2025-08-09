import React from 'react';
import { BarChart3, TrendingUp, Activity } from 'lucide-react';
import { PredictionResult } from '../types/prediction';

interface Props {
  predictions: PredictionResult | null;
}

const ModelComparison: React.FC<Props> = ({ predictions }) => {
  if (!predictions) return null;

  const models = [
    predictions.linearRegression,
    predictions.randomForest,
    predictions.xgBoost,
    predictions.ensemble
  ];

  const maxValue = Math.max(...models.map(m => m.value));
  const minValue = Math.min(...models.map(m => m.value));
  const avgValue = models.reduce((sum, m) => sum + m.value, 0) / models.length;

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <BarChart3 className="w-6 h-6 text-purple-400" />
        <h2 className="text-xl font-semibold text-white">Model Comparison</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual Comparison */}
        <div>
          <h3 className="text-lg font-medium text-white mb-4">Prediction Values</h3>
          <div className="space-y-4">
            {models.map((model) => (
              <div key={model.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-purple-200 text-sm">{model.name}</span>
                  <span className="text-white font-semibold">
                    ${model.value.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-1000 ${model.color}`}
                    style={{ width: `${(model.value / maxValue) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div>
          <h3 className="text-lg font-medium text-white mb-4">Statistical Analysis</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm font-medium">Highest</span>
              </div>
              <div className="text-xl font-bold text-white">
                ${maxValue.toLocaleString()}
              </div>
              <div className="text-purple-300 text-xs mt-1">
                {models.find(m => m.value === maxValue)?.name}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 text-sm font-medium">Average</span>
              </div>
              <div className="text-xl font-bold text-white">
                ${avgValue.toLocaleString()}
              </div>
              <div className="text-purple-300 text-xs mt-1">
                All models
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-red-400 transform rotate-180" />
                <span className="text-red-400 text-sm font-medium">Lowest</span>
              </div>
              <div className="text-xl font-bold text-white">
                ${minValue.toLocaleString()}
              </div>
              <div className="text-purple-300 text-xs mt-1">
                {models.find(m => m.value === minValue)?.name}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-400 text-sm font-medium">Variance</span>
              </div>
              <div className="text-xl font-bold text-white">
                ${(maxValue - minValue).toLocaleString()}
              </div>
              <div className="text-purple-300 text-xs mt-1">
                Range difference
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-400/30 rounded-lg">
            <p className="text-purple-200 text-sm">
              <strong>Best Model:</strong> {models.find(m => m.value === maxValue)?.name} with {models.find(m => m.value === maxValue)?.confidence}% confidence
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelComparison;