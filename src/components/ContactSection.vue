<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Award, Briefcase, Clock, Github, Linkedin, Mail, MapPin } from 'lucide-vue-next'
import { PROFILE } from '../data/profile'

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()
</script>

<template>
  <section id="contact" class="py-10 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="glass-card rounded-3xl p-6 sm:p-8 lg:p-9 relative overflow-hidden">
        <!-- Subtle corner ambient accent -->
        <div
          class="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br from-emerald-500/12 to-emerald-500/12 blur-3xl"
          aria-hidden="true"
        />

        <div class="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <!-- Left Copy -->
          <div class="lg:col-span-5 space-y-4">
            <div class="flex items-center gap-3">
              <img
                :src="PROFILE.avatarUrl"
                :alt="PROFILE.name"
                class="h-12 w-12 rounded-2xl object-cover border border-emerald-500/30 bg-[#080B09] shrink-0"
              />
              <div>
                <p class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#00D084]">
                  06 // Contact
                </p>
                <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F4F7F4]">
                  Let’s <span class="gradient-text">Connect</span>
                </h2>
              </div>
            </div>

            <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Open to connecting with fellow students, engineers, and teams interested in {{ PROFILE.careerInterest }}.
            </p>

            <div class="flex flex-col gap-2 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <div class="flex items-center gap-2.5">
                <MapPin class="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{{ PROFILE.location }} · {{ PROFILE.university }}</span>
              </div>
              <div class="flex items-center gap-2.5">
                <Clock class="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{{ PROFILE.roleLabel }} · {{ PROFILE.degree }} ({{ PROFILE.educationPeriod }})</span>
              </div>
            </div>

            <!-- Dedicated Credentials Quick Links -->
            <div class="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                @click="emit('navigate', 'certificates')"
                class="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-400/50 transition-colors cursor-pointer"
              >
                <Award class="h-3.5 w-3.5" />
                <span>Certificates</span>
                <ArrowRight class="h-3 w-3" />
              </button>
              <button
                type="button"
                @click="emit('navigate', 'internship')"
                class="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-400/50 transition-colors cursor-pointer"
              >
                <Briefcase class="h-3.5 w-3.5" />
                <span>Internship Experience</span>
                <ArrowRight class="h-3 w-3" />
              </button>
            </div>
          </div>

          <!-- Right Official Social & Contact Cards -->
          <div class="lg:col-span-7 grid gap-4 sm:grid-cols-3">
            <!-- Email -->
            <a
              :href="`mailto:${PROFILE.email}`"
              class="group glass-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50"
            >
              <div>
                <div class="flex items-center justify-between">
                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300"
                  >
                    <Mail class="h-5 w-5" />
                  </div>
                  <ArrowUpRight
                    class="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400"
                  />
                </div>
                <h3 class="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                  Email
                </h3>
                <p class="mt-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-300 break-all">
                  {{ PROFILE.email }}
                </p>
              </div>
              <span class="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                Send an email
              </span>
            </a>

            <!-- LinkedIn -->
            <a
              :href="PROFILE.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="group glass-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/50"
            >
              <div>
                <div class="flex items-center justify-between">
                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-600 dark:text-teal-300"
                  >
                    <Linkedin class="h-5 w-5" />
                  </div>
                  <ArrowUpRight
                    class="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-400"
                  />
                </div>
                <h3 class="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                  LinkedIn
                </h3>
                <p class="mt-1 font-mono text-[11px] text-teal-600 dark:text-teal-300 truncate">
                  /in/jue-hnin-pwint-tun
                </p>
              </div>
              <span class="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                View LinkedIn profile
              </span>
            </a>

            <!-- GitHub -->
            <a
              :href="PROFILE.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="group glass-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50"
            >
              <div>
                <div class="flex items-center justify-between">
                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300"
                  >
                    <Github class="h-5 w-5" />
                  </div>
                  <ArrowUpRight
                    class="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400"
                  />
                </div>
                <h3 class="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                  GitHub
                </h3>
                <p class="mt-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-300 break-all">
                  @{{ PROFILE.githubUsername }}
                </p>
              </div>
              <span class="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                Explore repositories
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
