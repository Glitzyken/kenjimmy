<script setup lang="ts">
import type { Project } from '~/data/projects'

const props = defineProps<{
  project: Project
}>()

const { showToast } = useToast()

function handleClick() {
  if (props.project.toastMessage) {
    showToast(props.project.toastMessage, 5000)
  }
}
</script>

<template>
  <a
    v-if="project.link"
    :href="project.link"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`${project.name} (${project.techUsed})`"
    class="group card-lift relative block overflow-hidden rounded-lg bg-light dark:bg-dark shadow-md hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime aspect-[16/9]"
  >
    <NuxtImg
      :src="project.imgUrl"
      :alt="project.alt"
      :width="project.width"
      :height="project.height"
      loading="lazy"
      class="h-full w-full object-cover"
    />
    <div
      class="absolute inset-x-0 bottom-0 bg-noir/85 backdrop-blur-[2px] px-4 py-3 text-white translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300 ease-out"
    >
      <p class="text-sm font-bold leading-snug">
        {{ project.name }}
      </p>
      <p class="text-xs text-gray-200 mt-0.5">
        {{ project.techUsed }}
      </p>
    </div>
  </a>

  <button
    v-else
    type="button"
    :aria-label="`${project.name} (${project.techUsed})`"
    class="group card-lift relative block w-full text-left overflow-hidden rounded-lg bg-light dark:bg-dark shadow-md hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime aspect-[16/9]"
    @click="handleClick"
  >
    <NuxtImg
      :src="project.imgUrl"
      :alt="project.alt"
      :width="project.width"
      :height="project.height"
      loading="lazy"
      class="h-full w-full object-cover"
    />
    <div
      class="absolute inset-x-0 bottom-0 bg-noir/85 backdrop-blur-[2px] px-4 py-3 text-white translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300 ease-out"
    >
      <p class="text-sm font-bold leading-snug">
        {{ project.name }}
      </p>
      <p class="text-xs text-gray-200 mt-0.5">
        {{ project.techUsed }}
      </p>
    </div>
  </button>
</template>
