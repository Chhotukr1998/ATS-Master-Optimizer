
import React from 'react';
import { JobRole } from '../types';

interface RoleSelectorProps {
  selectedRole: JobRole;
  onSelect: (role: JobRole) => void;
}

const ROLE_INFO: Record<JobRole, { description: string; responsibilities: string[] }> = {
  [JobRole.BACKEND_DEVELOPER]: {
    description: "Architects the invisible backbone of modern software, leveraging microservices, Go, Node.js, and high-performance SQL/NoSQL databases to ensure lightning-fast data processing and impenetrable security.",
    responsibilities: ["Distributed Systems", "Database Optimization", "Security & Auth"]
  },
  [JobRole.FRONTEND_DEVELOPER]: {
    description: "The visual engineer crafting immersive digital experiences using React, Next.js, and Tailwind CSS. Focuses on the delicate balance between high-fidelity UI design and optimized web performance.",
    responsibilities: ["Modern Frameworks", "State Management", "Asset Optimization"]
  },
  [JobRole.FULLSTACK_DEVELOPER]: {
    description: "The complete technical strategist, fluidly navigating between client-side interactivity and server-side complexity with the T3 stack (TypeScript, tRPC, Tailwind) and serverless architectures.",
    responsibilities: ["System Architecture", "API Integration", "Deployment Pipelines"]
  },
  [JobRole.MOBILE_APP_DEVELOPER]: {
    description: "A specialized builder of pocket-sized ecosystems, utilizing Swift for iOS or Kotlin for Android. Master of native performance, smooth animations, and complex offline-first data synchronization.",
    responsibilities: ["Swift/Kotlin/React Native", "Offline Persistence", "App Store Compliance"]
  },
  [JobRole.DEVOPS_ENGINEER]: {
    description: "The master of automation and scale, orchestrating Kubernetes clusters and Terraform-driven infrastructure to create self-healing, high-velocity CI/CD delivery pipelines.",
    responsibilities: ["CI/CD Automation", "Infrastructure as Code", "Container Orchestration"]
  },
  [JobRole.CLOUD_ARCHITECT]: {
    description: "A visionary systems designer who maps complex business needs into AWS, Azure, or GCP ecosystems, optimizing for global scalability, cost-efficiency, and disaster recovery readiness.",
    responsibilities: ["AWS/Azure/GCP", "Microservices Design", "Cloud Migration Strategy"]
  },
  [JobRole.CYBERSECURITY_SPECIALIST]: {
    description: "The digital guardian implementing zero-trust architectures and advanced encryption. They hunt vulnerabilities using ethical hacking methodologies and secure systems against sophisticated threats.",
    responsibilities: ["Penetration Testing", "Threat Modeling", "Incident Response"]
  },
  [JobRole.QA_AUTOMATION_ENGINEER]: {
    description: "A quality evangelist who writes complex test suites in Playwright or Cypress, ensuring every line of code meets rigorous standards through automated regression and performance stress testing.",
    responsibilities: ["Test Framework Design", "E2E Testing", "Performance Benchmarking"]
  },
  [JobRole.DATA_SCIENTIST]: {
    description: "The digital alchemist transforming raw data into predictive gold using Python, PyTorch, and LLMs. They uncover hidden narratives through deep learning and advanced statistical modeling.",
    responsibilities: ["Predictive Analysis", "NLP & AI", "Data Wrangling"]
  },
  [JobRole.PRODUCT_MANAGER]: {
    description: "The connective tissue between engineering, design, and business. They define the 'Why' and the 'When,' using data-backed roadmaps and user-centric discovery to lead products to market success.",
    responsibilities: ["Market Research", "Product Strategy", "Feature Prioritization"]
  },
  [JobRole.UI_UX_DESIGNER]: {
    description: "The architect of human-computer harmony. They use Figma to build cohesive design systems, conducting deep user research to solve complex friction points and create delightful, intuitive journeys.",
    responsibilities: ["User Personas", "A/B Testing", "Interaction Design"]
  },
  [JobRole.GRAPHIC_DESIGNER]: {
    description: "The visual storyteller who defines brand identity. Using the Adobe Creative Suite, they weave together typography, color theory, and layout to create visceral emotional connections with audiences.",
    responsibilities: ["Visual Branding", "Print & Digital Media", "Vector Illustration"]
  },
  [JobRole.MOTION_DESIGNER]: {
    description: "A kinetic artist who brings static pixels to life using After Effects and Cinema 4D. They enhance digital storytelling through sophisticated timing, spatial awareness, and fluid visual transitions.",
    responsibilities: ["After Effects mastery", "2D/3D Animation", "Kinetic Typography"]
  },
  [JobRole.VIDEO_EDITOR]: {
    description: "The final storyteller, sculpting raw footage into cinematic narratives using Premiere Pro or DaVinci Resolve. They master the rhythm of the cut and the psychological impact of color grading.",
    responsibilities: ["Post-Production", "Motion Graphics", "Color Correction"]
  },
  [JobRole.CONTENT_STRATEGIST]: {
    description: "The strategic voice of a brand, developing multi-channel narratives that resonate. They balance SEO-driven visibility with high-impact storytelling to build authority and community engagement.",
    responsibilities: ["Editorial Planning", "Copywriting", "Audience Analysis"]
  },
  [JobRole.DIGITAL_MARKETING_SPECIALIST]: {
    description: "The growth engineer who masters the algorithms of Google and Meta. They use high-precision targeting, conversion rate optimization (CRO), and data analytics to scale brand reach and revenue.",
    responsibilities: ["SEO/SEM Strategy", "Conversion Analytics", "Paid Media Management"]
  }
};

const RoleSelector: React.FC<RoleSelectorProps> = ({ selectedRole, onSelect }) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center px-1">
        <label className="text-sm font-semibold text-gray-300">Target Career Path</label>
        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Select One</span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.values(JobRole).map((role) => (
          <div key={role} className="relative group/role">
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-5 rounded-2xl glass border border-blue-500/20 shadow-2xl shadow-blue-500/10 invisible group-hover/role:visible group-focus-within/role:visible opacity-0 group-hover/role:opacity-100 group-focus-within/role:opacity-100 scale-95 group-hover/role:scale-100 group-focus-within/role:scale-100 transition-all duration-200 z-50 pointer-events-none">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                <div className="text-blue-400 font-bold text-[10px] uppercase tracking-tighter">Market Specialist Insights</div>
              </div>
              
              <p className="text-gray-100 text-xs leading-relaxed mb-4 font-medium italic">
                {ROLE_INFO[role]?.description || "Strategic role overview and market placement."}
              </p>
              
              <div className="space-y-2">
                <div className="text-[9px] text-gray-500 font-bold uppercase">Core Competencies:</div>
                <div className="flex flex-wrap gap-1.5">
                  {(ROLE_INFO[role]?.responsibilities || ["Professionalism", "Strategy", "Execution"]).map((task, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-blue-500/10 rounded-md text-[9px] text-blue-300 border border-blue-500/10">
                      {task}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Tooltip Arrow */}
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-800 border-r border-b border-blue-500/20 rotate-45"></div>
            </div>

            <button
              onClick={() => onSelect(role)}
              className={`w-full px-4 py-4 text-xs font-bold rounded-xl border transition-all duration-200 text-left relative flex items-center justify-between group/btn ${
                selectedRole === role
                  ? 'bg-blue-600/20 border-blue-500 text-white shadow-xl shadow-blue-500/10'
                  : 'bg-slate-800/40 border-white/5 text-gray-400 hover:border-white/20 hover:bg-slate-800/60'
              }`}
            >
              <span className="truncate pr-2">{role}</span>
              
              {/* Info Icon Container */}
              <div className={`p-1 rounded-md transition-colors ${
                selectedRole === role ? 'text-blue-400' : 'text-gray-600 group-hover/btn:text-gray-400'
              }`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleSelector;
