
export interface VideoMetadata {
  id?: string;
  title: string;
  description: string;
  tags: string[];
  thumbnailUrl?: string;
  duration?: string;
}

export interface AnalysisResult {
  seoScore: number;
  retentionScore: number;
  ctrScore: number;
  suggestions: {
    titles: string[];
    hooks: string[];
    descriptionImprovements: string;
    keywordGaps: string[];
    thumbnailStrategy: string;
  };
  pacingAnalysis: string;
}

export interface ThumbnailAnalysisResult {
  overallScore: number;
  colorAnalysis: string;
  contrastScore: number;
  emotionDetected: string;
  abTestIdeas: string[];
  visualHierarchy: string;
}

export interface ContentIdea {
  id: string;
  topic: string;
  hook: string;
  potential: 'High' | 'Medium' | 'Trending';
  niche: string;
}

export interface ChannelInfo {
  handle: string;
  title: string;
  subscriberCount: string;
  videoCount: string;
  niche: string;
  description: string;
}

export interface ChannelMetrics {
  impressions: string;
  ctr: string;
  avgWatchTime: string;
  subscribers: string;
  chartData: any[];
}

export enum AppSection {
  DASHBOARD = 'dashboard',
  ANALYZER = 'analyzer',
  SEO_STUDIO = 'seo',
  THUMBNAIL_LAB = 'thumbnail',
  PLANNER = 'planner',
  DOCS = 'docs'
}
