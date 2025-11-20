import React from 'react';
import type { NutritionPlan } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Droplets, Utensils } from 'lucide-react';

interface DietViewProps {
  nutrition: NutritionPlan;
}

const DietView: React.FC<DietViewProps> = ({ nutrition }) => {
  const data = [
    { name: 'Protein', value: nutrition.protein, color: '#3b82f6' }, // blue-500
    { name: 'Carbs', value: nutrition.carbs, color: '#10b981' },   // emerald-500
    { name: 'Fats', value: nutrition.fats, color: '#f59e0b' },     // amber-500
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Macros Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-2">Daily Targets</h3>
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-4xl font-extrabold text-slate-900">{nutrition.calories}</span>
          <span className="text-slate-500">kcal</span>
        </div>

        <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => `${value}g`}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none mb-8">
                <div className="text-center">
                    <span className="block text-xs text-slate-400">Macros</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <div className="p-2 bg-blue-50 rounded-lg">
                <div className="text-xs text-blue-600 font-medium">Protein</div>
                <div className="font-bold text-blue-900">{nutrition.protein}g</div>
            </div>
            <div className="p-2 bg-emerald-50 rounded-lg">
                <div className="text-xs text-emerald-600 font-medium">Carbs</div>
                <div className="font-bold text-emerald-900">{nutrition.carbs}g</div>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg">
                <div className="text-xs text-amber-600 font-medium">Fats</div>
                <div className="font-bold text-amber-900">{nutrition.fats}g</div>
            </div>
        </div>
      </div>

      {/* Hydration & Meals Card */}
      <div className="space-y-6">
        <div className="bg-blue-500 p-6 rounded-2xl shadow-lg shadow-blue-200 text-white relative overflow-hidden">
            <Droplets className="absolute top-4 right-4 w-16 h-16 text-blue-400 opacity-30" />
            <h4 className="text-blue-100 font-medium mb-1">Hydration Goal</h4>
            <p className="text-2xl font-bold">{nutrition.hydrationGoal}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-slate-400" /> Suggested Meals
            </h3>
            <ul className="space-y-3">
                {nutrition.mealExamples.map((meal, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                        <span className="bg-slate-100 text-slate-500 font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-xs">
                            {idx + 1}
                        </span>
                        <span className="mt-0.5">{meal}</span>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default DietView;