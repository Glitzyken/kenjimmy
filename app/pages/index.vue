<script setup lang="ts">
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '~/data/site'
import { buildSeoMeta } from '~/utils/seo'

useSeoMeta(
  buildSeoMeta({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: '/',
  }),
)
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
