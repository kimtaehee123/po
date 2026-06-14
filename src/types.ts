export type TabType = 'home' | 'education' | 'projects' | 'activities' | 'contact' | 'timeline' | 'qa';

export interface EducationData {
  id: string;
  schoolName: string;
  department: string;
  period: string;
  logoUrl: string;
  questions: string[];
  answers: {
    text: string;
    links?: { title: string; url: string; icon: string }[];
    badge?: string;
  }[];
}

export interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  logoUrl: string;
  question: string;
  answer: string;
  mainImage: string;
  links: { title: string; url: string; secondary?: boolean }[];
  instruction?: string;
}

export interface ActivityData {
  id: string;
  title: string;
  orgName: string;
  period: string;
  logoUrl: string;
  qas: {
    question: string;
    answer: string;
    galleryToggleLabel?: string;
    galleryImages?: string[];
    instagramUrl?: string;
  }[];
}

export interface QAItem {
  question: string;
  answer: string;
}
