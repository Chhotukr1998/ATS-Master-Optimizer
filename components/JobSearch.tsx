
import React, { useState } from 'react';
import { searchJobs } from '../services/geminiService';
import { JobPosting } from '../types';

const JobSearch: React.FC = () => {
  const [keywords, setKeywords] = useState('');
  const [location, setLocation] = useState('');
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<{ message: string; type: 'empty' | 'error' | null }>({ message: '', type: null });
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keywords.trim()) return;

    setIsSearching(true);
    setError({ message: '', type: null });
    setHasSearched(true);
    
    try {
      const results = await searchJobs(keywords, location);
      setJobs(results);
      
      if (results.length === 0) {
        setError({ 
          message: `We couldn't find any active listings for "${keywords}" ${location ? `in "${location}"` : 'globally'}.`, 
          type: 'empty' 
        });
      }
    } catch (err: any) {
      console.error(err);
      let errorMessage = "Our live search engine encountered a technical hiccup.";
      
      if (err?.message?.includes('API_KEY')) {
        errorMessage = "Invalid API configuration. Please check your credentials.";
      } else if (err?.message?.includes('network') || !navigator.onLine) {
        errorMessage = "Network connection issue. Please check your internet and try again.";
      } else if (err?.message?.includes('safety')) {
        errorMessage = "Your search query was flagged by safety filters. Please try more professional keywords.";
      }

      setError({ 
        message: errorMessage, 
        type: 'error' 
      });
      setJobs([]);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setKeywords('');
    setLocation('');
    setJobs([]);
    setError({ message: '', type: null });
    setHasSearched(false);
  };

  return (
    <div className="w-full glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl flex flex-col gap-8 transition-all duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Live Market Search
          </h3>
          <p className="text-gray-400 text-sm">Real-time opportunities aggregated from across the web.</p>
        </div>
        {hasSearched && (
          <button 
            onClick={clearSearch}
            className="text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
          >
            Reset Filters
          </button>
        )}
      </div>

      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
        <div className="flex-[2] relative">
          <input
            type="text"
            placeholder="Role (e.g. Senior Frontend Engineer)"
            className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-600"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
        </div>
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Location (Remote, NY...)"
            className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-600"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={isSearching || !keywords.trim()}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-gray-600 text-white font-bold rounded-2xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
        >
          {isSearching ? (
            <>
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              Scanning Web...
            </>
          ) : (
            'Search'
          )}
        </button>
      </form>

      {/* Enhanced Feedback UI */}
      {error.type && (
        <div className={`p-8 rounded-3xl border text-center flex flex-col items-center gap-4 ${
          error.type === 'empty' ? 'bg-white/5 border-white/10' : 'bg-red-500/5 border-red-500/20'
        }`}>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            error.type === 'empty' ? 'bg-slate-800 text-gray-400' : 'bg-red-500/10 text-red-400'
          }`}>
            {error.type === 'empty' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            )}
          </div>
          
          <div className="max-w-md">
            <p className={`font-semibold mb-2 ${error.type === 'empty' ? 'text-white' : 'text-red-400'}`}>
              {error.type === 'empty' ? 'No exact matches found' : 'Search Error'}
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              {error.message}
            </p>
          </div>

          {error.type === 'empty' && (
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              <button 
                onClick={() => { setLocation('Remote'); }} 
                className="text-[10px] uppercase font-bold text-blue-400 hover:text-white px-3 py-1.5 rounded-lg border border-blue-500/20 hover:bg-blue-500/10 transition-all"
              >
                Try "Remote"
              </button>
              <button 
                onClick={() => { setKeywords(prev => prev.split(' ')[0]); }} 
                className="text-[10px] uppercase font-bold text-blue-400 hover:text-white px-3 py-1.5 rounded-lg border border-blue-500/20 hover:bg-blue-500/10 transition-all"
              >
                Broaden Keywords
              </button>
            </div>
          )}
          
          {error.type === 'error' && (
            <button 
              onClick={handleSearch}
              className="mt-2 px-5 py-2 bg-white text-black text-xs font-bold rounded-xl hover:bg-gray-200 transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      )}

      {jobs.length > 0 && !error.type && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {jobs.map((job, idx) => (
            <a
              key={idx}
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-white/5 border border-white/5 rounded-3xl hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors leading-tight">{job.title}</h4>
                  <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded-md font-bold shrink-0">NEW</span>
                </div>
                <p className="text-blue-300 text-sm font-semibold mb-1">{job.company}</p>
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {job.location}
                </div>
                <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed mb-4">{job.description}</p>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <span className="text-[10px] text-gray-600 font-bold uppercase">{job.postedDate}</span>
                <span className="text-blue-400 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Apply Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobSearch;
