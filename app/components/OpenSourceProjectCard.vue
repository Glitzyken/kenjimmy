<script setup lang="ts">
import type { Project } from '~/data/projects'

withDefaults(
  defineProps<{
    project: Project
    showDescription?: boolean
  }>(),
  {
    showDescription: false,
  },
)
</script>

<template>
  <article
    v-if="showDescription"
    class="card-lift flex h-full flex-col overflow-hidden rounded-lg bg-white dark:bg-dark shadow-md hover:shadow-xl"
  >
    <a
      :href="project.link"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${project.name}${project.badge ? ` (${project.badge})` : ''} — ${project.techUsed}`"
      class="group relative flex flex-col justify-between overflow-hidden bg-noir dark:bg-[#0b0e14] p-6 sm:p-7 aspect-[16/9] text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-prime"
    >
      <div class="flex items-center justify-between gap-3">
        <span class="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-prime/20 text-gold">
          <AppIcon
            name="terminal"
            class="h-4 w-4"
          />
        </span>
        <span
          v-if="project.badge"
          class="rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold"
        >
          {{ project.badge }}
        </span>
      </div>

      <div class="mt-4">
        <p
          v-if="project.installCommand"
          class="inline-block rounded-md bg-white/10 px-3 py-1.5 font-mono text-xs sm:text-sm text-gray-100"
        >
          $ {{ project.installCommand }}
        </p>
        <p
          v-if="project.metaLabel"
          class="mt-3 text-xs font-medium text-gray-300"
        >
          {{ project.metaLabel }}
        </p>
      </div>

      <div
        class="absolute inset-x-0 bottom-0 bg-[#b83227] px-4 py-2.5 text-white translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300 ease-out"
      >
        <p class="text-xs font-bold">
          {{ project.techUsed }}
        </p>
      </div>
    </a>

    <div class="flex flex-1 flex-col justify-between p-5 sm:p-6">
      <div>
        <div class="flex flex-wrap items-center gap-2.5">
          <h3 class="text-lg font-bold leading-snug text-dark dark:text-light">
            {{ project.name }}
          </h3>
          <span
            v-if="project.badge"
            class="rounded-full bg-light dark:bg-noir px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-gray-body dark:text-gray-200 border border-gray-200 dark:border-gray-700"
          >
            {{ project.badge }}
          </span>
        </div>
        <p class="mt-2 text-sm leading-relaxed text-gray-body dark:text-gray-300">
          {{ project.description }}
        </p>
      </div>

      <div
        v-if="project.secondaryLinks?.length"
        class="mt-4 flex flex-wrap items-center gap-4 pt-3 border-t border-gray-100 dark:border-gray-700/70"
      >
        <a
          v-for="link in project.secondaryLinks"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary dark:text-secondary-light hover:text-prime dark:hover:text-prime transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime rounded"
        >
          <span>{{ link.label }}</span>
          <AppIcon
            name="external-link"
            class="h-3 w-3"
          />
        </a>
      </div>
    </div>
  </article>

  <a
    v-else
    :href="project.link"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`${project.name}${project.badge ? ` (${project.badge})` : ''} (${project.techUsed})`"
    class="group card-lift relative flex flex-col justify-between overflow-hidden rounded-lg bg-noir dark:bg-[#0b0e14] p-6 sm:p-7 shadow-md hover:shadow-xl text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime aspect-[16/9]"
  >
    <div class="flex items-center justify-between gap-3">
      <span class="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-prime/20 text-gold">
        <AppIcon
          name="terminal"
          class="h-4 w-4"
        />
      </span>
      <span
        v-if="project.badge"
        class="rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold"
      >
        {{ project.badge }}
      </span>
    </div>

    <div>
      <p class="text-lg sm:text-xl font-bold leading-snug text-white">
        {{ project.name }}
      </p>
      <p
        v-if="project.installCommand"
        class="mt-2 inline-block rounded-md bg-white/10 px-3 py-1 font-mono text-xs text-gray-100"
      >
        $ {{ project.installCommand }}
      </p>
    </div>

    <div
      class="absolute inset-x-0 bottom-0 bg-[#b83227] px-4 py-3 text-white translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300 ease-out"
    >
      <p class="text-sm font-bold leading-snug">
        {{ project.name }}{{ project.badge ? ` (${project.badge})` : '' }}
      </p>
      <p class="text-xs text-white/90 mt-0.5">
        {{ project.techUsed }}
      </p>
    </div>
  </a>
</template>
