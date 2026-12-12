import {
  Atom,
  BarChart3,
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Coffee,
  Container,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  HardDrive,
  Laptop,
  Layers,
  LineChart,
  Network,
  Router,
  Server,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import type { SkillIconName, SkillItem } from '../data/skills'

export const SKILL_ICON_MAP: Record<SkillIconName, Component> = {
  Terminal,
  Coffee,
  FileCode2,
  Code2,
  Layers,
  Atom,
  Server,
  Zap,
  Database,
  HardDrive,
  BrainCircuit,
  Bot,
  Cpu,
  BarChart3,
  LineChart,
  Cloud,
  Container,
  Workflow,
  Network,
  Router,
  GitBranch,
  Laptop,
  Globe,
  Flame,
}

export function getSkillAccentClasses(accent: SkillItem['accent']): string {
  switch (accent) {
    case 'cyan':
      return 'text-emerald-600 dark:text-[#00D084] bg-emerald-500/10 border-emerald-500/25 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15'
    case 'blue':
      return 'text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/25 group-hover:border-teal-400/60 group-hover:bg-teal-500/15'
    case 'purple':
      return 'text-emerald-700 dark:text-[#39E6A1] bg-emerald-500/10 border-emerald-500/25 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15'
  }
}
