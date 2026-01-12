
export enum JobRole {
  BACKEND_DEVELOPER = 'Backend Developer',
  FRONTEND_DEVELOPER = 'Frontend Developer',
  FULLSTACK_DEVELOPER = 'Fullstack Developer',
  MOBILE_APP_DEVELOPER = 'Mobile App Developer',
  DEVOPS_ENGINEER = 'DevOps Engineer',
  CLOUD_ARCHITECT = 'Cloud Architect',
  CYBERSECURITY_SPECIALIST = 'Cybersecurity Specialist',
  QA_AUTOMATION_ENGINEER = 'QA Engineer',
  DATA_SCIENTIST = 'Data Scientist',
  PRODUCT_MANAGER = 'Product Manager',
  UI_UX_DESIGNER = 'UI/UX Designer',
  GRAPHIC_DESIGNER = 'Graphic Designer',
  MOTION_DESIGNER = 'Motion Designer',
  VIDEO_EDITOR = 'Video Editor',
  CONTENT_STRATEGIST = 'Content Strategist',
  DIGITAL_MARKETING_SPECIALIST = 'Digital Marketer'
}

export interface RecommendedJob {
  title: string;
  companyType: string;
  matchScore: number;
  reason: string;
  keySkills: string[];
}

export interface JobPosting {
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  postedDate: string;
}

export interface AnalysisResult {
  score: number;
  marketAlignment: string;
  missingKeywords: string[];
  strengths: string[];
  weaknesses: string[];
  suggestedImprovements: string[];
  industryTrends: string[];
  aiStudioPrompt: string;
  optimizedResume: string;
  extractedSkills: {
    technical: string[];
    tools: string[];
    softSkills: string[];
  };
  recommendedJobs: RecommendedJob[];
}

export interface FileData {
  base64: string;
  mimeType: string;
  fileName: string;
}
