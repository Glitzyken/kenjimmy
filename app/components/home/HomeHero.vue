<script setup lang="ts">
import { AVAILABILITY_LABEL, CONTACT_EMAIL, PORTRAIT_URL } from "~/data/site";

const { $gsap, $SplitText } = useNuxtApp();

const heroRef = ref<HTMLElement | null>(null);
const calloutRef = ref<HTMLElement | null>(null);
const nameRef = ref<HTMLElement | null>(null);
const roleRef = ref<HTMLElement | null>(null);
const bioRef = ref<HTMLElement | null>(null);
const talkBtnRef = ref<HTMLElement | null>(null);
const talkRingRef = ref<HTMLElement | null>(null);
const portraitRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context | null = null;
let split: { revert: () => void } | null = null;
let disposed = false;

onMounted(async () => {
  if (!heroRef.value || !$gsap || !$SplitText) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Wait for Roboto to load before splitting characters to avoid layout shift
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness promise rejects
    }
  }
  if (disposed || !heroRef.value) return;

  ctx = $gsap.context(() => {
    const tl = $gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    if (calloutRef.value) {
      tl.from(calloutRef.value, {
        scale: 0,
        opacity: 0,
        y: 10,
        duration: 0.4,
        ease: "back.out(1.8)",
        clearProps: "transform,opacity",
      });
    }

    if (nameRef.value) {
      const instance = $SplitText.create(nameRef.value, {
        type: "words,chars",
        aria: "auto",
      });
      split = instance;
      tl.from(
        instance.chars,
        {
          opacity: 0,
          y: 14,
          duration: 0.42,
          stagger: 0.032,
          ease: "power2.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            split?.revert();
            split = null;
          },
        },
        "-=0.12",
      );
    }

    if (roleRef.value) {
      tl.from(
        roleRef.value,
        {
          opacity: 0,
          y: 12,
          duration: 0.35,
          clearProps: "transform,opacity",
        },
        "-=0.28",
      );
    }

    if (bioRef.value) {
      tl.from(
        bioRef.value,
        {
          opacity: 0,
          y: 16,
          duration: 0.4,
          clearProps: "transform,opacity",
        },
        "-=0.2",
      );
    }

    if (portraitRef.value) {
      tl.from(
        portraitRef.value,
        {
          y: 12,
          scale: 0.97,
          duration: 0.5,
          clearProps: "transform",
        },
        0,
      );
    }

    if (talkBtnRef.value) {
      tl.from(
        talkBtnRef.value,
        {
          opacity: 0,
          scale: 0.6,
          rotation: -14,
          duration: 0.55,
          ease: "elastic.out(1, 0.5)",
          clearProps: "transform,opacity",
        },
        "-=0.15",
      );
    }

    if (talkRingRef.value) {
      tl.add(() => {
        $gsap.to(talkRingRef.value, {
          scale: 1.12,
          opacity: 0.55,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }
  }, heroRef.value);
});

onBeforeUnmount(() => {
  disposed = true;
  ctx?.revert();
  split?.revert();
  ctx = null;
  split = null;
});
</script>

<template>
  <section
    ref="heroRef"
    class="pt-4 sm:pt-8 lg:pt-10 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center"
  >
    <!-- Copy column -->
    <div
      class="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left lg:pl-6"
    >
      <!-- Speech bubble -->
      <div
        ref="calloutRef"
        class="relative mb-6 inline-block rounded-md bg-dark dark:bg-prime px-5 py-3 text-base font-medium text-light shadow-sm"
      >
        It's me
        <span
          class="absolute left-1/2 lg:left-auto lg:right-4 -bottom-2 -translate-x-1/2 lg:translate-x-0 h-0 w-0 border-x-[8px] border-x-transparent border-t-[9px] border-t-dark dark:border-t-prime"
          aria-hidden="true"
        />
      </div>

      <h1
        ref="nameRef"
        class="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-gray-body dark:text-light"
      >
        <span class="block">Omonigho</span>{{ " "
        }}<span class="block">Kenneth Jimmy</span>
      </h1>

      <div ref="roleRef" class="mt-4">
        <p
          class="text-sm sm:text-base font-bold tracking-[0.1em] uppercase text-gray-body dark:text-gray-300"
        >
          PRODUCT ENGINEER
        </p>
        <p
          class="mt-1.5 text-xs sm:text-sm font-medium text-secondary dark:text-secondary-light"
        >
          {{ AVAILABILITY_LABEL }}
        </p>
      </div>

      <p
        ref="bioRef"
        class="mt-7 max-w-sm lg:max-w-[23rem] text-sm sm:text-[0.95rem] leading-relaxed text-gray-body/90 dark:text-gray-300"
      >
        A.K.A. Glitzyken. Backend-heavy Product Engineer in Lagos, Nigeria with
        over five years of experience building scalable web applications and
        APIs with TypeScript, Nuxt, Nest.js, Node.js, and Redis. Available for
        full-time or contract roles.
      </p>

      <!-- Round let's talk button -->
      <div class="mt-10 self-start ml-8 sm:ml-24 lg:ml-14">
        <a
          ref="talkBtnRef"
          :href="`mailto:${CONTACT_EMAIL}`"
          aria-label="Let's talk via email"
          class="group relative inline-flex h-[108px] w-[108px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime"
        >
          <span
            ref="talkRingRef"
            class="pointer-events-none absolute inset-0 rounded-full bg-prime/45"
            aria-hidden="true"
          />
          <NuxtImg
            src="/images/talkButton.png"
            alt=""
            format="webp"
            width="86"
            height="86"
            sizes="86px"
            loading="eager"
            class="relative z-10 h-[82px] w-[82px] rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>
    </div>

    <!-- Portrait column -->
    <div
      ref="portraitRef"
      class="lg:col-span-6 flex justify-center lg:justify-center"
    >
      <NuxtImg
        :src="PORTRAIT_URL"
        alt="Illustration portrait of Omonigho Kenneth Jimmy"
        format="webp"
        width="423"
        height="633"
        sizes="240px sm:300px lg:350px"
        loading="eager"
        fetchpriority="high"
        class="w-[240px] sm:w-[300px] lg:w-[350px] h-auto max-w-full object-contain select-none"
      />
    </div>
  </section>
</template>
