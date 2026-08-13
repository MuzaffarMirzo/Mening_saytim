export interface Skill {
  name: string;
  category: 'ai' | 'backend' | 'hardware' | 'design' | 'general';
  level: number; // 0 - 100
  iconName: string;
  description: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string[];
  skillsUsed: string[];
  highlightColor?: string;
}

export interface ValuePillar {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  bgGradient: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'ai' | 'backend' | 'hardware' | 'design';
  description: string;
  longDescription: string;
  tags: string[];
  image?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  telegram: string;
  linkedin: string;
  location: string;
  availability: string;
}
