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
      return 'text-cyan-500 bg-cyan-500/10 border-cyan-500/25 group-hover:border-cyan-400/60 group-hover:bg-cyan-500/15'
    case 'blue':
      return 'text-blue-500 bg-blue-500/10 border-blue-500/25 group-hover:border-blue-400/60 group-hover:bg-blue-500/15'
    case 'purple':
      return 'text-purple-500 bg-purple-500/10 border-purple-500/25 group-hover:border-purple-400/60 group-hover:bg-purple-500/15'
  }
}
