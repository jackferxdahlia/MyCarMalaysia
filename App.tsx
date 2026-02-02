import React, { useState, useEffect } from 'react';
import { SalaryInput } from './components/SalaryInput';
import { CostBreakdownChart } from './components/CostBreakdownChart';
import { CarCard } from './components/CarCard';
import { CarRecommendation, LoadingState } from './types';
import { fetchCarRecommendations } from './services/geminiService';

const App: React.FC = () => {
  const [salary, setSalary] = useState<number>(5000);
  const [preferences, setPreferences] = useState<string>('');
  const [cars, setCars] = useState<CarRecommendation[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [error, setError] = useState<string | null>(null);

  const performAnalysis = async () => {
    setLoadingState(LoadingState.LOADING);
    setError(null);
    try {
      const data = await fetchCarRecommendations(salary, preferences);
      setCars(data);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err) {
      setError("Unable to generate recommendations. Please try again.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  // Initial load
  useEffect(() => {
    performAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  const netSalary = salary * 0.88; // Simple approximation
  const recommendedMaxTotal = netSalary * 0.40;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-12">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">MyCar<span className="text-emerald-400">Malaysia</span></h1>
          </div>
          <div className="text-sm text-slate-400 hidden sm:block">
            Powered by Gemini AI
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Top Section: Controls & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* Left: Controls */}
          <div className="lg:col-span-4">
             <SalaryInput 
               salary={salary}
               setSalary={setSalary}
               preferences={preferences}
               setPreferences={setPreferences}
               onAnalyze={performAnalysis}
               loadingState={loadingState}
             />
          </div>

          {/* Right: Charts/Stats */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <p className="text-slate-400 text-xs uppercase font-semibold">Est. Net Salary</p>
                <p className="text-2xl font-bold text-white mt-1">RM{netSalary.toFixed(0)}</p>
                <p className="text-xs text-slate-500 mt-1">After ~12% deductions</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <p className="text-slate-400 text-xs uppercase font-semibold">Safe Installment</p>
                <p className="text-2xl font-bold text-emerald-400 mt-1">RM{(netSalary * 0.15).toFixed(0)}</p>
                <p className="text-xs text-slate-500 mt-1">15% of Net Income</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                 <p className="text-slate-400 text-xs uppercase font-semibold">Max Total Cost</p>
                <p className="text-2xl font-bold text-yellow-400 mt-1">RM{recommendedMaxTotal.toFixed(0)}</p>
                <p className="text-xs text-slate-500 mt-1">40% Net (Car + Opex)</p>
              </div>
            </div>

            {/* Chart */}
            {cars.length > 0 && (
              <CostBreakdownChart data={cars} salary={salary} />
            )}
            
            {cars.length === 0 && loadingState !== LoadingState.LOADING && (
              <div className="flex items-center justify-center h-full bg-slate-800/50 rounded-xl border border-slate-700 border-dashed p-8 text-slate-500">
                Wait for analysis...
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section: Car List */}
        <div className="mb-4 flex items-center justify-between">
           <h2 className="text-2xl font-bold text-white">Top Recommendations</h2>
           <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">Sorted by Financial Sense</span>
        </div>

        {loadingState === LoadingState.LOADING ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-slate-800 h-64 rounded-xl"></div>
            ))}
          </div>
        ) : loadingState === LoadingState.ERROR ? (
          <div className="bg-red-900/20 border border-red-800 text-red-200 p-6 rounded-xl text-center">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cars.map((car, index) => (
              <CarCard key={index} car={car} rank={index + 1} />
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default App;