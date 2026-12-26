<script setup lang="ts">
import { ABOUT_PHOTO_URL } from '~/data/site'

const sectionRef = ref<HTMLElement | null>(null)
useSectionReveal(sectionRef)
</script>

<template>
  <section
    ref="sectionRef"
    class="pb-20 lg:pb-28"
  >
    <div class="mx-auto max-w-[44rem] rounded-xl bg-light dark:bg-dark shadow-[0_14px_34px_rgba(0,0,0,0.08)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.4)] px-6 py-8 sm:px-8 sm:py-10">
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-7 items-start">
        <div class="sm:col-span-6">
          <NuxtImg
            :src="ABOUT_PHOTO_URL"
            alt="Omonigho Kenneth Jimmy wearing a Veet shirt"
            format="webp"
            width="360"
            height="450"
            sizes="360px sm:320px"
            loading="lazy"
            decoding="async"
            class="w-full rounded-md object-cover aspect-[4/5] shadow-sm"
          />
        </div>

        <ul class="sm:col-span-6 space-y-3 text-sm sm:text-[0.95rem] text-gray-body dark:text-gray-200 pt-1">
          <li class="flex items-start gap-2.5">
            <AppIcon
              name="building"
              class="h-4 w-4 mt-0.5 shrink-0 text-gray-body dark:text-gray-300"
            />
            <span>
              Building
              <a
                href="https://joinveet.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="font-bold underline underline-offset-2 hover:text-prime transition-colors"
              >joinveet.com</a>
            </span>
          </li>
          <li class="flex items-start gap-2.5">
            <AppIcon
              name="sparkles"
              class="h-4 w-4 mt-0.5 shrink-0 text-gray-body dark:text-gray-300"
            />
            <span>Exploring Agentic AI</span>
          </li>
          <li class="flex items-start gap-2.5">
            <AppIcon
              name="chess-knight"
              class="h-4 w-4 mt-0.5 shrink-0 text-gray-body dark:text-gray-300"
            />
            <span>Play online chess at leisure</span>
          </li>
          <li class="pt-0.5">
            <strong class="text-dark dark:text-light">Fun Fact:</strong> I am a pretty good dancer 😁
          </li>
        </ul>
      </div>

      <div class="mt-10 sm:mt-12">
        <SectionHeading
          title="README"
          as="h2"
          compact
        />

        <div class="space-y-4 text-sm sm:text-[0.95rem] leading-[1.75] text-gray-body dark:text-gray-300">
          <p>
            I'm a self-taught, backend-heavy Product Engineer based in Lagos,
            Nigeria with over five years of experience across the JavaScript and
            TypeScript ecosystem. I've independently built and deployed
            production-grade systems for two startups, led product engineering
            teams, and created an unofficial open-source Node.js SDK for
            MyCover.ai.
          </p>
          <p>
            My core stack includes Node.js, Nest.js, TypeScript, Nuxt (Vue.js),
            PostgreSQL, MongoDB, Redis, Docker, and AWS. Lately, I've been
            exploring Agentic AI and developer tooling. I'm currently available
            for full-time or contract roles.
          </p>
          <p>
            Outside of coding, I play chess, soccer, and video games, watch
            movies, read newsletters, and keep sharpening my craft.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
