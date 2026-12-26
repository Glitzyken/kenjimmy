<script setup lang="ts">
import { NATIVE_PROJECTS, OPEN_SOURCE_PROJECTS, WEB_PROJECTS } from '~/data/projects'

const sectionRef = ref<HTMLElement | null>(null)
useSectionReveal(sectionRef)
</script>

<template>
  <section
    ref="sectionRef"
    class="pb-20 lg:pb-24"
  >
    <SectionHeading
      title="My Works"
      subtitle="Few Of My Past And Present Projects"
    />

    <h3 class="text-xl sm:text-2xl font-bold text-gray-body dark:text-light mb-6">
      Web Applications
    </h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
      <ProjectCard
        v-for="project in WEB_PROJECTS"
        :key="project.id"
        :project="project"
      />
    </div>

    <h3 class="text-xl sm:text-2xl font-bold text-gray-body dark:text-light mt-12 mb-6">
      Open Source
    </h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
      <OpenSourceProjectCard
        v-for="project in OPEN_SOURCE_PROJECTS"
        :key="project.id"
        :project="project"
      />
    </div>

    <h3 class="text-xl sm:text-2xl font-bold text-gray-body dark:text-light mt-12 mb-6">
      Native Applications
    </h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
      <NativeProjectCard
        v-for="project in NATIVE_PROJECTS"
        :key="project.id"
        :project="project"
      />
    </div>

    <ResumeCallout />
  </section>
</template>
