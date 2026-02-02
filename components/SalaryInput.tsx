import React from 'react';
import { LoadingState } from '../types';

interface SalaryInputProps {
  salary: number;
  setSalary: (val: number) => void;
  preferences: string;
  setPreferences: (val: string) => void;
  onAnalyze: () => void;
  loadingState: LoadingState;
}

export const SalaryInput: React.FC<SalaryInputProps> = ({
  salary,
  setSalary,
  preferences,
  setPreferences,
  onAnalyze,
  loadingState
}) => {
  
  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSalary(Number(e.target.value));
  };

  const isLoading = loadingState === LoadingState.LOADING;

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 h-full flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Financial Profile
        </h2>

        <div className="mb-6">
          <label className="block text-slate-400 text-sm font-medium mb-2">Monthly Gross Salary (MYR)</label>
          <div className="flex items-center gap-4">
            <input 
              type="number" 
              value={salary} 
              onChange={(e) => setSalary(Number(e.target.value))}
              className="bg-slate-900 border border-slate-600 text-white text-lg rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5"
            />
          </div>
          <input 
            type="range" 
            min="2000" 
            max="20000" 
            step="100" 
            value={salary} 
            onChange={handleRangeChange}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer mt-3 accent-emerald-500"
          />
          <p className="text-xs text-slate-500 mt-2">
            *Estimating Net Salary ~RM{(salary * 0.88).toFixed(0)} (EPF/SOCSO deducted)
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-slate-400 text-sm font-medium mb-2">Car Preferences (Optional)</label>
          <textarea 
            rows={3}
            placeholder="e.g. Need a large boot for family, prefer SUV, or strict budget..."
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            className="bg-slate-900 border border-slate-600 text-white text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5 resize-none"
          />
        </div>
      </div>

      <button 
        onClick={onAnalyze}
        disabled={isLoading}
        className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-all transform active:scale-95 ${
          isLoading 
            ? 'bg-slate-600 cursor-not-allowed' 
            : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/50'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing Market...
          </div>
        ) : (
          "Generate Analysis"
        )}
      </button>
    </div>
  );
};