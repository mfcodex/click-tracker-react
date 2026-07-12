import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Developer");

  return (
    // flex items-center justify-center min-h-screen replaces the parent CSS block
    <div className="flex items-center justify-center min-h-screen bg-slate-100 font-sans p-6">
      
      {/* The styled box wrapper */}
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-sm w-full text-center">
        <h1 className="text-2xl font-bold text-slate-800">React Workspace </h1>
        <hr className="my-5 border-slate-200" />

        {/* Greeting Section */}
        <h2 className="text-xl font-semibold text-slate-700">Welcome, {name}!</h2>
        <p className="text-sm text-slate-400 mt-1 mb-3">Type your name below:</p>
        
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          className="px-4 py-2 text-base border border-slate-300 rounded-md w-full text-center focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <hr className="my-6 border-slate-200" />

        {/* Counter Section */}
        <h3 className="text-lg font-medium text-slate-700 mb-4">Clicks Recorded: {count}</h3>
        
        <div className="flex justify-center gap-3">
          <button 
            onClick={() => setCount(count + 1)}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow transition-colors cursor-pointer"
          >
            Add 1 Click
          </button>

          <button 
            onClick={() => setCount(0)}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 font-medium rounded-lg transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;