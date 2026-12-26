<script setup lang="ts">
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '~/data/site'
import { buildCanonicalLink, buildSeoMeta } from '~/utils/seo'
import { buildHomeJsonLd, buildJsonLdScript } from '~/utils/structured-data'

useSeoMeta(
  buildSeoMeta({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: '/',
  }),
)

useHead({
  link: [buildCanonicalLink('/')],
  script: [buildJsonLdScript(buildHomeJsonLd(), 'json-ld-home')],
})
</script>

<template>
  <div>
    <HomeHero />
    <HomeSkills />
    <HomeAbout />
    <HomeWorks />
    <HomeContact />
  </div>
</template>
