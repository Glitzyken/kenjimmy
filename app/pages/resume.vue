<script setup lang="ts">
import { BRAND_GROUPS } from "~/data/brands";
import { EXPERIENCE_TIMELINE, RESUME_SUMMARY } from "~/data/experience";
import { buildCanonicalLink, buildSeoMeta } from "~/utils/seo";
import { buildJsonLdScript, buildResumeJsonLd } from "~/utils/structured-data";

const PAGE_TITLE = "Resume | Omonigho Kenneth Jimmy";
const PAGE_DESCRIPTION =
  "Experience, resume PDF, and technologies used by Omonigho Kenneth Jimmy — backend-heavy Product Engineer working with TypeScript, Nuxt, Nest.js, Node.js, Redis, Docker, and AWS.";

const GROUP_HEADINGS: Record<string, string> = {
  frontend: "Frontend Technologies",
  backend: "Backend Technologies",
  others: "Other Tools and Technologies",
};

useSeoMeta(
  buildSeoMeta({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/resume/",
  }),
);

useHead({
  link: [buildCanonicalLink("/resume/")],
  script: [
    buildJsonLdScript(
      buildResumeJsonLd(PAGE_TITLE, PAGE_DESCRIPTION),
      "json-ld-resume",
    ),
  ],
});
</script>

<template>
  <div class="pt-4 lg:pt-6">
    <!-- Top header + Download button -->
    <div
      class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8"
    >
      <SectionHeading title="Resume" as="h1" compact />

      <a
        href="/resume.pdf"
        download
        class="inline-flex items-center justify-center gap-2.5 self-start rounded-full bg-dark dark:bg-prime px-6 py-3 text-sm font-bold text-light dark:text-white shadow-sm hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime"
      >
        <AppIcon name="download" class="h-4 w-4 shrink-0" />
        <span>Download Resume</span>
      </a>
    </div>

    <!-- Summary -->
    <section
      aria-label="Summary"
      class="rounded-md bg-light dark:bg-dark px-6 py-6 sm:px-9 sm:py-7"
    >
      <p
        class="text-sm sm:text-[0.95rem] leading-[1.75] text-gray-body dark:text-gray-200 max-w-3xl"
      >
        {{ RESUME_SUMMARY }}
      </p>
    </section>

    <!-- Experience Timeline -->
    <section class="mt-14">
      <SectionHeading title="Experience" as="h2" />

      <ol class="relative border-l-2 border-prime/30 ml-2 sm:ml-3 space-y-9">
        <li
          v-for="item in EXPERIENCE_TIMELINE"
          :key="item.id"
          class="relative pl-6 sm:pl-8"
        >
          <span
            class="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-prime ring-4 ring-white dark:ring-[#161b22]"
            aria-hidden="true"
          />

          <div
            class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
          >
            <h3
              class="text-lg font-bold text-dark dark:text-light leading-snug"
            >
              {{ item.company }}
              <span class="font-normal text-gray-body dark:text-gray-300">
                — {{ item.role }}
              </span>
            </h3>
            <p
              class="text-xs sm:text-sm font-medium text-secondary dark:text-secondary-light shrink-0"
            >
              {{ item.period }}
            </p>
          </div>

          <p
            v-if="item.employmentType"
            class="mt-1 text-xs uppercase tracking-wider font-medium text-gray-body dark:text-gray-400"
          >
            {{ item.employmentType }}
          </p>

          <ul
            class="mt-3 list-disc pl-5 space-y-1.5 text-sm sm:text-[0.95rem] leading-relaxed text-gray-body dark:text-gray-300"
          >
            <li v-for="bullet in item.highlights" :key="bullet">
              {{ bullet }}
            </li>
          </ul>
        </li>
      </ol>
    </section>

    <!-- Tech I Use -->
    <section class="mt-14">
      <SectionHeading title="Tech I Use" as="h2" />

      <div class="space-y-8">
        <section
          v-for="group in BRAND_GROUPS"
          :key="group.id"
          class="rounded-md bg-light dark:bg-dark px-6 py-8 sm:px-9 sm:py-9"
        >
          <h3 class="sr-only">
            {{ GROUP_HEADINGS[group.id] ?? group.id }}
          </h3>
          <p
            class="text-sm sm:text-base italic text-gray-body dark:text-gray-200 mb-7"
          >
            {{ group.intro }}
          </p>

          <div class="flex flex-wrap items-center gap-x-8 gap-y-7 sm:gap-x-10">
            <a
              v-for="brand in group.items"
              :key="brand.name"
              :href="brand.website"
              target="_blank"
              rel="noopener noreferrer"
              :title="brand.name"
              :aria-label="brand.name"
              class="group inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-lg dark:bg-light/90 dark:p-2 transition-transform duration-200 hover:scale-[1.3] focus-visible:scale-[1.3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100"
            >
              <img
                v-if="brand.isSvg"
                :src="brand.url"
                alt=""
                width="56"
                height="56"
                loading="lazy"
                decoding="async"
                class="max-h-12 max-w-12 sm:max-h-14 sm:max-w-14 object-contain grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 transition-all duration-200"
              />
              <NuxtImg
                v-else
                :src="brand.url"
                alt=""
                format="webp"
                fit="inside"
                width="56"
                height="56"
                sizes="56px"
                loading="lazy"
                decoding="async"
                class="max-h-12 max-w-12 sm:max-h-14 sm:max-w-14 object-contain grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 transition-all duration-200"
              />
            </a>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>
