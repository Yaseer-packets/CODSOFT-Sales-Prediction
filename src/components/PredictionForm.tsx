import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { PredictionInputs } from '../types/prediction';

interface Props {
  onPredict: (inputs: PredictionInputs) => void;
  isLoading: boolean;
}

const PredictionForm: React.FC<Props> = ({ onPredict, isLoading }) => {
  const [inputs, setInputs] = useState<PredictionInputs>({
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
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(inputs);
  };

  const handleInputChange = (key: keyof PredictionInputs, value: any) => {
    const newInputs = { ...inputs, [key]: value };
    setInputs(newInputs);
    
    // Auto-predict on change
    setTimeout(() => onPredict(newInputs), 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Advertising Budget ($)
          </label>
          <input
            type="number"
            value={inputs.advertisingBudget}
            onChange={(e) => handleInputChange('advertisingBudget', parseInt(e.target.value))}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="50000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Product Category
          </label>
          <select
            value={inputs.productCategory}
            onChange={(e) => handleInputChange('productCategory', e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="home">Home & Garden</option>
            <option value="sports">Sports</option>
            <option value="books">Books</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Month
          </label>
          <select
            value={inputs.month}
            onChange={(e) => handleInputChange('month', parseInt(e.target.value))}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(2024, i).toLocaleString('default', { month: 'long' })}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Region
          </label>
          <select
            value={inputs.region}
            onChange={(e) => handleInputChange('region', e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="north">North</option>
            <option value="south">South</option>
            <option value="east">East</option>
            <option value="west">West</option>
            <option value="central">Central</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Age Group
          </label>
          <select
            value={inputs.ageGroup}
            onChange={(e) => handleInputChange('ageGroup', e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="18-24">18-24</option>
            <option value="25-34">25-34</option>
            <option value="35-44">35-44</option>
            <option value="45-54">45-54</option>
            <option value="55+">55+</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Income Group
          </label>
          <select
            value={inputs.incomeGroup}
            onChange={(e) => handleInputChange('incomeGroup', e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="low">Low Income</option>
            <option value="middle">Middle Income</option>
            <option value="high">High Income</option>
            <option value="premium">Premium</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Discount (%)
          </label>
          <input
            type="range"
            min="0"
            max="50"
            value={inputs.discountPercent}
            onChange={(e) => handleInputChange('discountPercent', parseInt(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="text-right text-purple-300 text-sm mt-1">{inputs.discountPercent}%</div>
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Historical Sales ($)
          </label>
          <input
            type="number"
            value={inputs.historicalSales}
            onChange={(e) => handleInputChange('historicalSales', parseInt(e.target.value))}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="120000"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4 pt-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={inputs.isHoliday}
            onChange={(e) => handleInputChange('isHoliday', e.target.checked)}
            className="form-checkbox h-4 w-4 text-blue-500 bg-white/10 border-white/20 rounded focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-purple-200 text-sm">Holiday Period</span>
        </label>

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={inputs.promotionalEvent}
            onChange={(e) => handleInputChange('promotionalEvent', e.target.checked)}
            className="form-checkbox h-4 w-4 text-blue-500 bg-white/10 border-white/20 rounded focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-purple-200 text-sm">Promotional Event</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Play className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        <span>{isLoading ? 'Generating Predictions...' : 'Generate Prediction'}</span>
      </button>
    </form>
  );
};

export default PredictionForm;