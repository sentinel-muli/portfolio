export type SectionId = 'bio' | 'security' | 'devops' | 'apps' | 'lab' | 'contact';

export interface SkillCategory {
  title: string;
  code: string;
  iconName: string;
  skills: { name: string; level: string; note?: string }[];
}

export interface KernelLogEntry {
  timestamp: string;
  level: 'INFO' | 'KERN' | 'SEC' | 'DEPLOY' | 'AUDIT';
  message: string;
  module: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'security' | 'devops' | 'web' | 'tauri' | 'lab' | 'data' | 'finance';
  badge: string;
  shortDesc: string;
  fullDesc: string;
  status?:
    | 'Completed'
    | 'Upcoming'
    | 'Active Development'
    | 'In Progress'
    | 'Planned / In Development'
    | 'Ongoing'
    | 'Private Build'
    | 'Coming Soon';
  bullets?: string[];
  quantitativeMetrics?: { label: string; value: string; detail?: string }[];
  tags: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  writeupUrl?: string;
  bentoSpan?: 'col-span-1' | 'col-span-2' | 'col-span-3' | 'md:col-span-2' | 'lg:col-span-2';
  architecture?: {
    problem: string;
    solution: string;
    securitySpecs: string[];
    lessonsLearned: string;
  };
  codeSnippet?: {
    filename: string;
    code: string;
  };
}

export interface TelemetryState {
  cpuUsage: number;
  ramUsage: number;
  netIn: number;
  netOut: number;
  uptimeSeconds: number;
  threatLevel: 'DEFCON 5 (NOMINAL)' | 'DEFCON 4 (ELEVATED)' | 'DEFCON 1 (BREACH)';
}
