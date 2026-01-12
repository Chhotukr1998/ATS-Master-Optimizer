
import React, { useState } from 'react';
import Header from './components/Header';
import RoleSelector from './components/RoleSelector';
import FileUpload from './components/FileUpload';
import AnalysisView from './components/AnalysisView';
import JobSearch from './components/JobSearch';
import { analyzeResume } from './services/geminiService';
import { JobRole, AnalysisResult, FileData } from './types';

const App: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<JobRole>(JobRole.BACKEND_DEVELOPER);
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!fileData) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await analyzeResume(fileData, selectedRole);
      setResult(analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze document.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (result) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-6xl mx-auto px-6 pt-12">
           <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Live Career Opportunities</h2>
            <JobSearch />
          </div>
        </div>
        <AnalysisView result={result} onReset={() => { setResult(null); setFileData(null); }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 mt-16 flex flex-col items-center">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
            AI-Powered ATS Score Checker
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Land your dream job with <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Market-Driven</span> Analysis.
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Upload your CV and let our AI compare your skills against the latest 2024-2025 trends for developers, designers, and creatives.
          </p>
        </div>

        <div className="w-full flex flex-col gap-12">
          <div className="glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl flex flex-col gap-10">
            <RoleSelector selectedRole={selectedRole} onSelect={setSelectedRole} />
            
            <FileUpload onFileSelect={setFileData} />

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl">
                {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={!fileData || isAnalyzing}
              className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
                !fileData || isAnalyzing
                  ? 'bg-slate-800 text-gray-500 cursor-not-allowed'
                  : 'bg-white text-black hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-white/10'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  AI is analyzing your profile...
                </>
              ) : (
                <>
                  Analyze Score
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </div>

          <div className="w-full">
            <h3 className="text-2xl font-bold text-center mb-8">Search Current Openings</h3>
            <JobSearch />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-full text-center">
          <div>
            <div className="text-2xl font-bold">100+</div>
            <div className="text-sm text-gray-500">Industry Skills Tracked</div>
          </div>
          <div>
            <div className="text-2xl font-bold">Real-time</div>
            <div className="text-sm text-gray-500">Market Trend Analysis</div>
          </div>
          <div>
            <div className="text-2xl font-bold">AI Prompt</div>
            <div className="text-sm text-gray-500">Studio Ready Exports</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
