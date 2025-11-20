import React, { useState } from 'react';
import type { UserProfile } from '../types';
import { GOALS, GENDERS, EXPERIENCES, EQUIPMENTS } from '../types';
import { Loader2, ChevronRight, Dumbbell, Ruler, Weight, Calendar } from 'lucide-react';

interface SetupFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const SetupForm: React.FC<SetupFormProps> = ({ onSubmit, isLoading }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserProfile>({
    age: 25,
    height: 175,
    weight: 75,
  gender: 'Male',
  goal: 'Build Muscle',
  experience: 'Beginner',
  equipment: 'Full Gym',
    daysPerWeek: 4,
  });

  const handleChange = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderStep1 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <Ruler className="w-5 h-5 text-blue-600" /> Basic Stats
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
          <select 
            value={formData.gender}
            onChange={(e) => handleChange('gender', e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
          >
            {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
          <input 
            type="number" 
            value={formData.age}
            onChange={(e) => handleChange('age', Number(e.target.value))}
            className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Height (cm)</label>
          <div className="relative">
            <input 
              type="number" 
              value={formData.height}
              onChange={(e) => handleChange('height', Number(e.target.value))}
              className="w-full p-3 pl-10 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <Ruler className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
          <div className="relative">
            <input 
              type="number" 
              value={formData.weight}
              onChange={(e) => handleChange('weight', Number(e.target.value))}
              className="w-full p-3 pl-10 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <Weight className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          </div>
        </div>
      </div>
      
      <button 
        type="button"
        onClick={nextStep}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-200"
      >
        Next Step <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <Dumbbell className="w-5 h-5 text-blue-600" /> Fitness Goals
      </h3>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Primary Goal</label>
        <div className="grid grid-cols-1 gap-3">
          {GOALS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => handleChange('goal', g)}
              className={`p-3 text-left rounded-xl border transition-all ${
                formData.goal === g 
                ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500' 
                : 'border-slate-200 hover:border-slate-300 text-slate-600'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Experience Level</label>
        <div className="flex gap-3">
          {EXPERIENCES.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => handleChange('experience', e)}
              className={`flex-1 p-2 text-sm rounded-lg border transition-all ${
                formData.experience === e 
                ? 'bg-slate-800 text-white border-slate-800' 
                : 'border-slate-200 hover:bg-slate-50 text-slate-600'
              }`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button 
          type="button"
          onClick={prevStep}
          className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition"
        >
          Back
        </button>
        <button 
          type="button"
          onClick={nextStep}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-blue-600" /> Logistics
      </h3>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Equipment Access</label>
        <select 
            value={formData.equipment}
            onChange={(e) => handleChange('equipment', e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {EQUIPMENTS.map(eq => <option key={eq} value={eq}>{eq}</option>)}
          </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Days per week to train: <span className="text-blue-600 font-bold">{formData.daysPerWeek}</span>
        </label>
        <input 
          type="range" 
          min="2" 
          max="7" 
          step="1"
          value={formData.daysPerWeek}
          onChange={(e) => handleChange('daysPerWeek', Number(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>2 days</span>
          <span>7 days</span>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button 
          type="button"
          onClick={prevStep}
          className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition"
        >
          Back
        </button>
        <button 
          onClick={handleSubmit}
          disabled={isLoading}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white p-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 transition-all"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Plan"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden">
      <div className="p-8">
        <div className="flex justify-between mb-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-2 flex-1 rounded-full mx-1 transition-all duration-500 ${i <= step ? 'bg-blue-600' : 'bg-slate-100'}`} />
          ))}
        </div>
        <div className="min-h-[320px]">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </div>
      </div>
    </div>
  );
};

export default SetupForm;