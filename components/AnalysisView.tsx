
import React from 'react';
import { AnalysisResult, RecommendedJob } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { jsPDF } from 'jspdf';

interface AnalysisViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, onReset }) => {
  const chartData = [
    { name: 'Score', value: result.score },
    { name: 'Remaining', value: 100 - result.score },
  ];

  const COLORS = ['#3b82f6', '#1e293b'];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result.aiStudioPrompt);
    alert('Prompt copied to clipboard! You can now paste this into Google AI Studio.');
  };

  const downloadAsTXT = () => {
    const blob = new Blob([result.optimizedResume], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ATS_Optimized_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadAsPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    
    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxWidth = pageWidth - (margin * 2);
    const lines = doc.splitTextToSize(result.optimizedResume, maxWidth);
    doc.text(lines, margin, margin);
    doc.save('ATS_Optimized_Resume.pdf');
  };

  const SkillBadge = ({ label, type }: { label: string, type: 'tech' | 'tool' | 'soft' | 'missing' | 'match' }) => {
    const styles = {
      tech: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
      tool: 'bg-purple-500/10 border-purple-500/20 text-purple-300',
      soft: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
      missing: 'bg-red-500/10 border-red-500/20 text-red-300 underline decoration-dotted decoration-red-500/50',
      match: 'bg-white/5 border-white/10 text-white/60'
    };
    return (
      <span className={`px-2 py-0.5 border text-[10px] font-semibold rounded-md transition-all ${styles[type]}`}>
        {label}
      </span>
    );
  };

  const JobCard = ({ job }: { job: RecommendedJob }) => (
    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all group/job">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-bold text-white group-hover/job:text-blue-400 transition-colors">{job.title}</h4>
          <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{job.companyType}</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-black text-blue-500">{job.matchScore}%</div>
          <div className="text-[9px] text-gray-600 font-bold uppercase">AI Match</div>
        </div>
      </div>
      
      {/* Mini Progress Bar */}
      <div className="w-full h-1 bg-white/5 rounded-full mb-4 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-1000"
          style={{ width: `${job.matchScore}%` }}
        />
      </div>

      <p className="text-xs text-gray-400 mb-4 leading-relaxed">{job.reason}</p>
      
      <div className="flex flex-wrap gap-1.5">
        {job.keySkills.map(s => <SkillBadge key={s} label={s} type="match" />)}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar: Score & Overview */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <div className="glass rounded-3xl p-8 flex flex-col items-center text-center">
            <h3 className="text-lg font-semibold mb-4">ATS Compatibility</h3>
            <div className="w-48 h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold">{result.score}%</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-4 italic">"{result.marketAlignment}"</p>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="font-semibold mb-4 text-blue-400 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Market Trends (2025)
            </h3>
            <ul className="space-y-3">
              {result.industryTrends.map((trend, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-300">
                  <span className="text-blue-500">▹</span>
                  {trend}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Main Content: Details */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
          
          {/* AI Career Matcher (New Feature) */}
          <div className="glass rounded-3xl p-8 border border-blue-500/20 bg-blue-500/5">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                AI Career Match Engine
              </h3>
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest px-3 py-1 bg-blue-400/10 rounded-full border border-blue-400/20 animate-pulse">Live Market Scan</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.recommendedJobs.map((job, idx) => (
                <JobCard key={idx} job={job} />
              ))}
            </div>
          </div>

          {/* Skill Base Section */}
          <div className="glass rounded-3xl p-8 border border-white/5">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Detected Skill Base
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Core Technical Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {result.extractedSkills.technical.map(s => <SkillBadge key={s} label={s} type="tech" />)}
                  {result.missingKeywords.slice(0, 3).map(s => <SkillBadge key={`m-${s}`} label={s} type="missing" />)}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Tools & Software</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.extractedSkills.tools.map(s => <SkillBadge key={s} label={s} type="tool" />)}
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Soft Competencies</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.extractedSkills.softSkills.map(s => <SkillBadge key={s} label={s} type="soft" />)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Optimized Resume Section */}
          <div className="glass rounded-3xl p-8 border border-blue-500/30">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  ATS-Optimized Resume
                </h3>
                <p className="text-xs text-gray-400 mt-1">Generated to bypass bot filters and highlight high-impact skills.</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={downloadAsPDF}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-xs font-bold rounded-xl transition-all hover:bg-gray-100 shadow-lg active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  PDF
                </button>
                <button 
                  onClick={downloadAsTXT}
                  className="flex items-center gap-2 px-5 py-2.5 bg-blue-600/20 border border-blue-500 text-blue-400 text-xs font-bold rounded-xl transition-all hover:bg-blue-600/30 shadow-lg active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  TXT
                </button>
              </div>
            </div>
            <div className="bg-black/40 p-6 rounded-2xl font-mono text-xs text-gray-300 overflow-y-auto max-h-[400px] whitespace-pre-wrap leading-relaxed border border-white/5 scrollbar-thin scrollbar-thumb-white/10">
              {result.optimizedResume}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass rounded-3xl p-6 border-l-4 border-green-500">
              <h3 className="font-bold text-green-400 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Key Strengths
              </h3>
              <ul className="space-y-2">
                {result.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-gray-300">• {s}</li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-3xl p-6 border-l-4 border-red-500">
              <h3 className="font-bold text-red-400 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Missing Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.map((k, i) => (
                  <span key={i} className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-300 text-xs rounded-full">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-6 text-purple-400">Optimization Plan</h3>
            <div className="space-y-4">
              {result.suggestedImprovements.map((step, i) => (
                <div key={i} className="flex gap-4 items-start p-4 bg-white/5 rounded-2xl">
                  <div className="w-8 h-8 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0 font-bold">
                    {i + 1}
                  </div>
                  <p className="text-gray-300 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={onReset}
            className="w-full py-4 border border-white/10 rounded-2xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-medium"
          >
            Scan Another Document
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
