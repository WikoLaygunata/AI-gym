import React from 'react';
import type { WorkoutDay } from '../types';
import { Clock, Activity } from 'lucide-react';

interface WorkoutViewProps {
  routine: WorkoutDay[];
}

const WorkoutView: React.FC<WorkoutViewProps> = ({ routine }) => {
  return (
    <div className="space-y-6">
      {routine.map((day, index) => (
        <div key={index} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg text-slate-800">{day.dayName}</h3>
              <p className="text-sm text-slate-500 flex items-center gap-1">
                <Activity className="w-3 h-3" /> {day.focus}
              </p>
            </div>
            <div className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              {day.exercises.length} Exercises
            </div>
          </div>
          
          <div className="divide-y divide-slate-50">
            {day.exercises.map((ex, i) => (
              <div key={i} className="p-4 hover:bg-slate-50/50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-slate-700">{ex.name}</h4>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-sm mb-3">
                  <div className="flex items-center gap-1 text-slate-600 bg-slate-100 rounded-md px-2 py-1">
                    <span className="font-bold">{ex.sets}</span> sets
                  </div>
                  <div className="flex items-center gap-1 text-slate-600 bg-slate-100 rounded-md px-2 py-1">
                    <span className="font-bold">{ex.reps}</span> reps
                  </div>
                  <div className="flex items-center gap-1 text-slate-600 bg-slate-100 rounded-md px-2 py-1">
                    <Clock className="w-3 h-3" /> {ex.rest}
                  </div>
                </div>
                
                {ex.notes && (
                  <p className="text-xs text-slate-500 italic bg-yellow-50 p-2 rounded border border-yellow-100">
                    Note: {ex.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorkoutView;