import React, { useState } from 'react';
import type { FitnessPlan } from '../types';
import WorkoutView from './WorkoutView';
import DietView from './DietView';
import ChatAdvisor from './ChatAdvisor';
import { Dumbbell, Utensils, MessageSquare, RefreshCw } from 'lucide-react';

interface DashboardProps {
  plan: FitnessPlan;
  onReset: () => void;
}

type Tab = 'workout' | 'diet' | 'chat';

const Dashboard: React.FC<DashboardProps> = ({ plan, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('workout');

  return (
    <div className="max-w-6xl mx-auto px-4 pb-12">
      {/* Header Area */}
      <div className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Your Custom Plan</h1>
          <p className="text-slate-500 mt-1 max-w-2xl">{plan.summary}</p>
        </div>
        <button 
          onClick={onReset}
          className="self-start px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" /> Start Over
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 md:pb-0">
        <button
          onClick={() => setActiveTab('workout')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
            activeTab === 'workout' 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
            : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Dumbbell className="w-4 h-4" /> Workout Routine
        </button>
        <button
          onClick={() => setActiveTab('diet')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
            activeTab === 'diet' 
            ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
            : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Utensils className="w-4 h-4" /> Nutrition Plan
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
            activeTab === 'chat' 
            ? 'bg-violet-600 text-white shadow-lg shadow-violet-200' 
            : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <MessageSquare className="w-4 h-4" /> AI Coach
        </button>
      </div>

      {/* Content Area */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'workout' && <WorkoutView routine={plan.workoutRoutine} />}
        {activeTab === 'diet' && <DietView nutrition={plan.nutrition} />}
        {activeTab === 'chat' && <ChatAdvisor />}
      </div>
    </div>
  );
};

export default Dashboard;