<script setup lang="ts">
import { NATIVE_PROJECTS, WEB_PROJECTS } from '~/data/projects'
import { buildSeoMeta } from '~/utils/seo'

useSeoMeta(
  buildSeoMeta({
    title: 'Portfolio | Kenneth Jimmy',
    description: 'Web and native applications built by Kenneth Jimmy.',
    path: '/portfolio',
  }),
)
</script>

<template>
  <div class="pt-4 lg:pt-6">
    <section>
      <SectionHeading
        title="Web Applications"
        as="h1"
      />
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <ProjectCard
          v-for="project in WEB_PROJECTS"
          :key="project.id"
          :project="project"
        />
      </div>
    </section>

    <section class="mt-14">
      <SectionHeading
        title="Native Applications"
        as="h2"
      />
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
        <NativeProjectCard
          v-for="project in NATIVE_PROJECTS"
          :key="project.id"
          :project="project"
        />
      </div>
    </section>

    <ResumeCallout />
  </div>
</template>
