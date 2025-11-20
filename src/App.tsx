// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import React, { useState } from 'react';
import type { UserProfile, FitnessPlan } from './types';
import { generateFitnessPlan } from './services/geminiService';
import SetupForm from './components/SetupForm';
import Dashboard from './components/Dashboard';
import { Zap } from 'lucide-react';

const App: React.FC = () => {
  const [plan, setPlan] = useState<FitnessPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (profile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      const generatedPlan = await generateFitnessPlan(profile);
      setPlan(generatedPlan);
    } catch (err) {
      setError("Failed to generate plan. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Zap className="w-5 h-5 text-white" fill="currentColor" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">FitGym<span className="text-blue-600">AI</span></span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-10">
        {!plan ? (
          <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
             <div className="text-center mb-10 max-w-lg">
               <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                 Build Your Dream Body with <span className="text-blue-600">AI</span>
               </h1>
               <p className="text-lg text-slate-600">
                 Get a hyper-personalized workout routine and nutrition plan tailored to your unique physiology and goals in seconds.
               </p>
             </div>
             
             {error && (
               <div className="w-full max-w-md mb-6 bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-sm text-center">
                 {error}
               </div>
             )}

             <SetupForm onSubmit={handleFormSubmit} isLoading={isLoading} />
             
             {isLoading && (
               <div className="mt-8 flex flex-col items-center text-slate-500 animate-pulse">
                 <p>Consulting the AI fitness experts...</p>
               </div>
             )}
          </div>
        ) : (
          <Dashboard plan={plan} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;