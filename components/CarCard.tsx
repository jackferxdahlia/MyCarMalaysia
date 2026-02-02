import React from 'react';
import { CarRecommendation } from '../types';

interface CarCardProps {
  car: CarRecommendation;
  rank: number;
}

export const CarCard: React.FC<CarCardProps> = ({ car, rank }) => {
  // Determine border color based on affordability score
  const scoreColor = car.affordabilityScore > 85 ? 'border-emerald-500' : car.affordabilityScore > 70 ? 'border-yellow-500' : 'border-red-500';
  const badgeColor = car.affordabilityScore > 85 ? 'bg-emerald-500/20 text-emerald-300' : car.affordabilityScore > 70 ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-300';

  return (
    <div className={`bg-slate-800 rounded-xl p-5 border-l-4 ${scoreColor} shadow-md hover:shadow-xl transition-all duration-300 group`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">#{rank} Recommended</span>
          <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
            {car.make} {car.model}
          </h3>
          <p className="text-slate-400 text-sm">{car.variant}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold ${badgeColor}`}>
          Score: {car.affordabilityScore}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4 text-sm">
        <div className="flex justify-between border-b border-slate-700/50 pb-1">
          <span className="text-slate-400">Est. Price</span>
          <span className="text-white font-medium">RM{car.estimatedPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between border-b border-slate-700/50 pb-1">
          <span className="text-emerald-400">Installment</span>
          <span className="text-emerald-400 font-bold">RM{car.monthlyInstallment}</span>
        </div>
        <div className="flex justify-between border-b border-slate-700/50 pb-1">
          <span className="text-slate-400">Fuel</span>
          <span className="text-slate-300">RM{car.estimatedFuelCost}</span>
        </div>
        <div className="flex justify-between border-b border-slate-700/50 pb-1">
          <span className="text-slate-400">Maint/Ins</span>
          <span className="text-slate-300">RM{Math.round(car.estimatedMaintenanceCost + car.insuranceAndRoadTaxMonthly)}</span>
        </div>
      </div>

      <div className="bg-slate-900/50 rounded-lg p-3 mb-3">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-400 uppercase">Total Monthly Cost</span>
          <span className="text-lg font-bold text-white">RM{car.totalMonthlyCost}</span>
        </div>
      </div>

      <p className="text-xs text-slate-400 italic leading-relaxed border-t border-slate-700 pt-2">
        "{car.reasoning}"
      </p>
    </div>
  );
};