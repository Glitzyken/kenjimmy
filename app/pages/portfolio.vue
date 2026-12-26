<script setup lang="ts">
import { NATIVE_PROJECTS, OPEN_SOURCE_PROJECTS, WEB_PROJECTS } from '~/data/projects'
import { buildCanonicalLink, buildSeoMeta } from '~/utils/seo'
import { buildJsonLdScript, buildPortfolioJsonLd } from '~/utils/structured-data'

const PAGE_TITLE = 'Portfolio | Omonigho Kenneth Jimmy'
const PAGE_DESCRIPTION =
  'Web applications, open-source tooling, and native apps built by Omonigho Kenneth Jimmy, including Veet, the unofficial MyCover.ai Node.js SDK, Mazino Makeovers, and IPA Mastery.'

useSeoMeta(
  buildSeoMeta({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: '/portfolio/',
  }),
)

useHead({
  link: [buildCanonicalLink('/portfolio/')],
  script: [
    buildJsonLdScript(
      buildPortfolioJsonLd(PAGE_TITLE, PAGE_DESCRIPTION),
      'json-ld-portfolio',
    ),
  ],
})
</script>

<template>
  <div class="pt-4 lg:pt-6">
    <section>
      <SectionHeading
        title="Web Applications"
        as="h1"
      />
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
        <ProjectCard
          v-for="project in WEB_PROJECTS"
          :key="project.id"
          :project="project"
          show-description
          heading-as="h2"
        />
      </div>
    </section>

    <section class="mt-14">
      <SectionHeading
        title="Open Source"
        as="h2"
      />
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
        <OpenSourceProjectCard
          v-for="project in OPEN_SOURCE_PROJECTS"
          :key="project.id"
          :project="project"
          show-description
        />
      </div>
    </section>

    <section class="mt-14">
      <SectionHeading
        title="Native Applications"
        as="h2"
      />
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
        <NativeProjectCard
          v-for="project in NATIVE_PROJECTS"
          :key="project.id"
          :project="project"
          show-description
        />
      </div>
    </section>

    <ResumeCallout />
  </div>
</template>
