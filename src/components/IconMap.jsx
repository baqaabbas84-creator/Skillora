import React from 'react';
import {
  Globe,
  Coffee,
  Cpu,
  Sparkles,
  Palette,
  BarChart3,
  Layout,
  Server,
  Layers,
  LineChart,
  Code2,
  PenTool,
  Briefcase,
  BookOpen,
  FolderGit2,
  Compass,
  Award,
  Clock,
  Terminal,
  CheckCircle2,
  FileText,
  HelpCircle,
  Newspaper,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Coffee,
  Cpu,
  Sparkles,
  Palette,
  BarChart3,
  Layout,
  Server,
  Layers,
  LineChart,
  Code2,
  PenTool,
  Briefcase,
  BookOpen,
  FolderGit2,
  Compass,
  Award,
  Clock,
  Terminal,
  CheckCircle2,
  FileText,
  HelpCircle,
  Newspaper,
};

export function DynamicIcon({ name, className = 'w-6 h-6' }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent className={className} />;
}
