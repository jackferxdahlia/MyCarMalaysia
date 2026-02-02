import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { CarRecommendation } from '../types';

interface CostBreakdownChartProps {
  data: CarRecommendation[];
  salary: number;
}

export const CostBreakdownChart: React.FC<CostBreakdownChartProps> = ({ data, salary }) => {
  // Take top 10 for a broader comparison given the larger dataset (50 cars)
  const chartData = data.slice(0, 10).map(car => ({
    name: `${car.make} ${car.model}`,
    Installment: car.monthlyInstallment,
    Fuel: car.estimatedFuelCost,
    Maintenance: car.estimatedMaintenanceCost + car.insuranceAndRoadTaxMonthly,
    Total: car.totalMonthlyCost
  }));

  const safeLimit = salary * 0.88 * 0.40; // 40% of net income

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-4">Top 10 Cars: Monthly Cost Breakdown</h3>
      <div className="flex-grow min-h-[500px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
          >
            <XAxis type="number" stroke="#94a3b8" />
            <YAxis dataKey="name" type="category" width={120} stroke="#94a3b8" fontSize={11} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
              itemStyle={{ color: '#e2e8f0' }}
              cursor={{fill: 'rgba(255,255,255,0.05)'}}
            />
            <Legend wrapperStyle={{ color: '#94a3b8' }} />
            <ReferenceLine x={safeLimit} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: 'Recommended Max (40% Net)', fill: '#ef4444', fontSize: 10 }} />
            <Bar dataKey="Installment" stackId="a" fill="#10b981" />
            <Bar dataKey="Fuel" stackId="a" fill="#3b82f6" />
            <Bar dataKey="Maintenance" name="Maint. & Ins." stackId="a" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-500 mt-2 text-center">
        *Maintenance includes average servicing + annual insurance/roadtax pro-rated monthly.
      </p>
    </div>
  );
};