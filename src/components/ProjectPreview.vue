<script setup lang="ts">
import { computed, type Component } from 'vue'
import type { ProjectVisualId } from '../data/projects'
import ContextShieldVisual from './visuals/ContextShieldVisual.vue'
import DockScopeVisual from './visuals/DockScopeVisual.vue'
import YangonTrafficVisual from './visuals/YangonTrafficVisual.vue'
import FourTasksVisual from './visuals/FourTasksVisual.vue'
import AiPythonVisual from './visuals/AiPythonVisual.vue'
import FlightNavVisual from './visuals/FlightNavVisual.vue'
import TaskBoardVisual from './visuals/TaskBoardVisual.vue'
import StudentHubVisual from './visuals/StudentHubVisual.vue'
import AstroCareVisual from './visuals/AstroCareVisual.vue'
import CafeAppVisual from './visuals/CafeAppVisual.vue'
import DisasterLinkVisual from './visuals/DisasterLinkVisual.vue'

const props = defineProps<{
  title: string
  visual?: ProjectVisualId
  thumbnailUrl?: string
}>()

const VISUALS: Record<ProjectVisualId, Component> = {
  contextshield: ContextShieldVisual,
  dockscope: DockScopeVisual,
  'yangon-traffic': YangonTrafficVisual,
  '4tasks': FourTasksVisual,
  'ai-python': AiPythonVisual,
  'flight-nav': FlightNavVisual,
  'task-board': TaskBoardVisual,
  studenthub: StudentHubVisual,
  astrocare: AstroCareVisual,
  'cafe-app': CafeAppVisual,
  'disaster-link': DisasterLinkVisual,
}

const visualComponent = computed(() => (props.visual ? VISUALS[props.visual] : null))
</script>

<template>
  <div
    class="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-[#080B12]"
  >
    <div
      class="absolute inset-0 transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.04]"
    >
      <component :is="visualComponent" v-if="visualComponent" />
      <img
        v-else-if="thumbnailUrl"
        :src="thumbnailUrl"
        :alt="`${title} project illustration`"
        class="h-full w-full object-cover"
      />
    </div>
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/30 via-transparent to-transparent"
      aria-hidden="true"
    />
  </div>
</template>
