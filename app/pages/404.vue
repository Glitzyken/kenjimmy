<script setup lang="ts">
definePageMeta({
  alias: ['/404.html'],
})

if (import.meta.server && !import.meta.prerender) {
  const event = useRequestEvent()
  if (event) {
    setResponseStatus(event, 404)
  }
}

useSeoMeta({
  title: 'Page Not Found | Omonigho Kenneth Jimmy',
  description: 'The page you are looking for could not be found on kenjimmy.xyz.',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <ErrorView :status-code="404" />
</template>
