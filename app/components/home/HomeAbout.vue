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
            alt="Kenneth Jimmy wearing a Veet shirt"
            width="360"
            height="450"
            loading="lazy"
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
              name="users"
              class="h-4 w-4 mt-0.5 shrink-0 text-gray-body dark:text-gray-300"
            />
            <span>
              Scaling
              <a
                href="https://spasora.xyz/"
                target="_blank"
                rel="noopener noreferrer"
                class="font-bold underline underline-offset-2 hover:text-prime transition-colors"
              >spasora.xyz</a>
            </span>
          </li>
          <li class="flex items-start gap-2.5">
            <AppIcon
              name="seedling"
              class="h-4 w-4 mt-0.5 shrink-0 text-gray-body dark:text-gray-300"
            />
            <span>Fancy Web3</span>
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
            I am an exceptional software engineer with solid knowledge and
            experience in the ever-evolving realm of technology and as a person,
            I have a strong discipline to learn, improve, and evolve.
          </p>
          <p>
            My career has been marked by a dedication to technical excellence
            and my expertise lies within the JavaScript ecosystem, where I've
            honed my skills to deliver efficient and user-centric software
            solutions. With a passion for solving complex problems, I am
            committed to pushing the boundaries of what's possible in software
            development.
          </p>
          <p>
            When I am not coding, I am either playing chess, soccer, video
            games, or watching movies. Other times I am reading newsletters or
            upskilling.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
