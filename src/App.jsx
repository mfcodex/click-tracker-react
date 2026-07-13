import { useState, useEffect } from "react";

function App() {
  // 1. Initialize states directly from localStorage (or fallback to defaults)
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("savedCount");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [name, setName] = useState(() => {
    return localStorage.getItem("savedName") || "Developer";
  });

  // 2. useEffect side effects: Save values to localStorage when they change
  useEffect(() => {
    localStorage.setItem("savedCount", count);
  }, [count]);

  useEffect(() => {
    localStorage.setItem("savedName", name);
  }, [name]);

  // Determine styling milestones
  const isMilestone = count >= 10;
  const isUltraMilestone = count >= 30;

  return (
    // Parent wrapper that animates dynamic theme colors based on count milestones
    <div className={`flex justify-center items-center min-h-screen font-sans p-6 transition-colors duration-500 ${
      isUltraMilestone 
        ? "bg-purple-950" 
        : isMilestone 
          ? "bg-emerald-950" 
          : "bg-slate-100"
    }`}>
      
      {/* The styled box wrapper */}
      <div className={`p-8 rounded-xl shadow-lg max-w-sm w-full text-center transition-all duration-500 border ${
        isUltraMilestone 
          ? "bg-purple-900/40 border-purple-500 shadow-purple-500/20" 
          : isMilestone 
            ? "bg-emerald-900/40 border-emerald-500 shadow-emerald-500/20" 
            : "bg-white border-transparent"
      }`}>
        <h1 className={`text-2xl font-bold transition-colors duration-500 ${
          isUltraMilestone || isMilestone ? "text-white" : "text-slate-800"
        }`}>
          React Workspace 
        </h1>
        <hr className={`my-5 border-t ${
          isUltraMilestone || isMilestone ? "border-white/10" : "border-slate-200"
        }`} />

        {/* Greeting Section */}
        <h2 className={`text-xl font-semibold transition-colors duration-500 ${
          isUltraMilestone || isMilestone ? "text-white" : "text-slate-700"
        }`}>
          Welcome, {name}!
        </h2>
        <p className={`text-sm mt-1 mb-3 transition-colors duration-500 ${
          isUltraMilestone || isMilestone ? "text-gray-300" : "text-slate-400"
        }`}>
          Type your name below:
        </p>
        
        {}
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          className={`px-4 py-2 text-base border rounded-md w-full text-center focus:outline-none transition-all ${
            isUltraMilestone || isMilestone 
              ? "bg-white/10 border-white/20 text-white placeholder-white/40 focus:ring-2 focus:ring-purple-400" 
              : "bg-white border-slate-300 text-slate-800 focus:ring-2 focus:ring-indigo-500"
          }`}
        />

        <hr className={`my-6 border-t ${
          isUltraMilestone || isMilestone ? "border-white/10" : "border-slate-200"
        }`} />

        {}
        {/* Counter Section */}
        <h3 className={`text-lg font-medium mb-4 transition-all duration-300 ${
          isUltraMilestone 
            ? "text-purple-300 scale-110 font-black animate-pulse" 
            : isMilestone 
              ? "text-emerald-300 scale-105 font-bold" 
              : "text-slate-700"
        }`}>
          {isUltraMilestone 
            ? `🔥 Ultra Milestone: ${count} Clicks! 🔥` 
            : isMilestone 
              ? `⭐ Milestone: ${count} Clicks! ⭐` 
              : `Clicks Recorded: ${count}`
          }
        </h3>
        
        <div className="flex justify-center gap-3">
          <button 
            onClick={() => setCount(count + 1)}
            className={`px-5 py-2.5 font-medium rounded-lg active:scale-95 transition-all cursor-pointer ${
              isUltraMilestone 
                ? "bg-purple-500 hover:bg-purple-600 text-white shadow-lg shadow-purple-500/20" 
                : isMilestone 
                  ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20" 
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            Add 1 Click
          </button>

          <button 
            onClick={() => setCount(0)}
            className={`px-5 py-2.5 font-medium rounded-lg border transition-colors cursor-pointer ${
              isUltraMilestone || isMilestone
                ? "bg-white/10 border-white/20 text-white hover:bg-white/20"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300"
            }`}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;