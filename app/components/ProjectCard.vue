<script setup lang="ts">
import type { Project } from '~/data/projects'

const props = withDefaults(
  defineProps<{
    project: Project
    showDescription?: boolean
    headingAs?: 'h2' | 'h3'
  }>(),
  {
    showDescription: false,
    headingAs: 'h3',
  },
)

const { showToast } = useToast()

function handleClick() {
  if (props.project.toastMessage) {
    showToast(props.project.toastMessage, 5000)
  }
}
</script>

<template>
  <article
    v-if="showDescription"
    class="card-lift flex h-full flex-col overflow-hidden rounded-lg bg-white dark:bg-dark shadow-md hover:shadow-xl"
  >
    <a
      v-if="project.link"
      :href="project.link"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${project.name} (${project.techUsed})`"
      class="group relative block overflow-hidden bg-light dark:bg-noir aspect-[16/9] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-prime"
    >
      <NuxtImg
        v-if="project.imgUrl"
        :src="project.imgUrl"
        :alt="project.alt || project.name"
        format="webp"
        :width="project.width || 1200"
        :height="project.height || 750"
        sizes="480px sm:640px md:520px"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover"
      />
      <div
        class="absolute inset-x-0 bottom-0 bg-noir/85 backdrop-blur-[2px] px-4 py-3 text-white translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300 ease-out"
      >
        <p class="text-xs text-gray-200">
          {{ project.techUsed }}
        </p>
      </div>
    </a>

    <button
      v-else
      type="button"
      :aria-label="`${project.name} (${project.techUsed})`"
      class="group relative block w-full text-left overflow-hidden bg-light dark:bg-noir aspect-[16/9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-prime"
      @click="handleClick"
    >
      <NuxtImg
        v-if="project.imgUrl"
        :src="project.imgUrl"
        :alt="project.alt || project.name"
        format="webp"
        :width="project.width || 1200"
        :height="project.height || 750"
        sizes="480px sm:640px md:520px"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover"
      />
      <div
        class="absolute inset-x-0 bottom-0 bg-noir/85 backdrop-blur-[2px] px-4 py-3 text-white translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300 ease-out"
      >
        <p class="text-xs text-gray-200">
          {{ project.techUsed }}
        </p>
      </div>
    </button>

    <div class="flex flex-1 flex-col justify-between p-5 sm:p-6">
      <div>
        <component
          :is="headingAs"
          class="text-lg font-bold leading-snug text-dark dark:text-light"
        >
          {{ project.name }}
        </component>
        <p class="mt-2 text-sm leading-relaxed text-gray-body dark:text-gray-300">
          {{ project.description }}
        </p>
      </div>
      <p class="mt-4 text-xs font-medium text-secondary dark:text-secondary-light">
        {{ project.techUsed }}
      </p>
    </div>
  </article>

  <a
    v-else-if="project.link"
    :href="project.link"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`${project.name} (${project.techUsed})`"
    class="group card-lift relative block overflow-hidden rounded-lg bg-light dark:bg-dark shadow-md hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime aspect-[16/9]"
  >
    <NuxtImg
      v-if="project.imgUrl"
      :src="project.imgUrl"
      :alt="project.alt || project.name"
      format="webp"
      :width="project.width || 1200"
      :height="project.height || 750"
      sizes="480px sm:640px md:520px"
      loading="lazy"
      decoding="async"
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
      v-if="project.imgUrl"
      :src="project.imgUrl"
      :alt="project.alt || project.name"
      format="webp"
      :width="project.width || 1200"
      :height="project.height || 750"
      sizes="480px sm:640px md:520px"
      loading="lazy"
      decoding="async"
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
