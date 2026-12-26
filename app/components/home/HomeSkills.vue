<script setup lang="ts">
const { $gsap } = useNuxtApp();

const sectionRef = ref<HTMLElement | null>(null);
const cardRef = ref<HTMLElement | null>(null);
const backendRef = ref<HTMLElement | null>(null);
const frontendRef = ref<HTMLElement | null>(null);
const ctaRef = ref<HTMLElement | null>(null);

const layer1Ref = ref<HTMLElement | null>(null);
const layer2Ref = ref<HTMLElement | null>(null);
const layer3Ref = ref<HTMLElement | null>(null);
const layer4Ref = ref<HTMLElement | null>(null);
const layer5Ref = ref<HTMLElement | null>(null);
const layer6Ref = ref<HTMLElement | null>(null);
const layer7Ref = ref<HTMLElement | null>(null);

let mm: gsap.MatchMedia | null = null;

onMounted(() => {
  if (!cardRef.value || !$gsap) return;

  mm = $gsap.matchMedia();
  mm.add(
    "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    () => {
      const tl = $gsap.timeline({
        scrollTrigger: {
          trigger: cardRef.value,
          start: "top 14%",
          end: "+=150%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Layer 1 (developer in chair) and BACKEND start already visible — no empty box!
      if (layer2Ref.value) {
        tl.from(layer2Ref.value, { opacity: 0, y: 24, duration: 0.2 }, 0.04);
      }
      if (layer3Ref.value) {
        tl.from(
          layer3Ref.value,
          { opacity: 0, scale: 0.88, y: -18, duration: 0.24 },
          0.16,
        );
      }
      if (frontendRef.value) {
        tl.from(frontendRef.value, { opacity: 0, y: 22, duration: 0.24 }, 0.22);
      }
      if (layer4Ref.value) {
        tl.from(
          layer4Ref.value,
          { opacity: 0, x: 40, y: 30, scale: 0.7, duration: 0.22 },
          0.36,
        );
      }
      if (layer5Ref.value) {
        tl.from(
          layer5Ref.value,
          { opacity: 0, x: -40, y: 30, scale: 0.7, duration: 0.22 },
          0.44,
        );
      }
      if (layer6Ref.value) {
        tl.from(
          layer6Ref.value,
          { opacity: 0, x: 35, scale: 0.7, duration: 0.22 },
          0.54,
        );
      }
      if (layer7Ref.value) {
        tl.from(
          layer7Ref.value,
          { opacity: 0, x: -35, scale: 0.7, duration: 0.22 },
          0.62,
        );
      }
      if (ctaRef.value) {
        tl.from(ctaRef.value, { opacity: 0, y: 18, duration: 0.22 }, 0.7);
      }

      // Slight hold at the end so the assembled scene can be appreciated
      tl.to({}, { duration: 0.2 });
    },
  );
});

onBeforeUnmount(() => {
  mm?.revert();
  mm = null;
});
</script>

<template>
  <section ref="sectionRef" class="pb-16 lg:pb-24">
    <SectionHeading title="My Top Skills" subtitle="What I Do" />

    <div
      ref="cardRef"
      class="rounded-xl bg-light dark:bg-dark px-6 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden"
    >
      <!-- Skills text column -->
      <div class="lg:col-span-5 flex flex-col items-center text-center">
        <div ref="backendRef" class="max-w-sm">
          <h3
            class="text-sm sm:text-base font-bold uppercase tracking-wider text-gray-body dark:text-light"
          >
            BACKEND
          </h3>
          <p
            class="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-gray-body dark:text-gray-300"
          >
            I build scalable and maintainable backend applications using
            cutting-edge technologies like Nest.js, Docker, Redis, PostgreSQL,
            and MongoDB
          </p>
        </div>

        <div ref="frontendRef" class="mt-8 max-w-sm">
          <h3
            class="text-sm sm:text-base font-bold uppercase tracking-wider text-gray-body dark:text-light"
          >
            FRONTEND
          </h3>
          <p
            class="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-gray-body dark:text-gray-300"
          >
            I build client-side applications with modern features like SPA and
            maintain semantic coding style among other best practices for SEO
            optimisation, using modern tech like Nuxt (Vue.js), TailwindCSS,
            Pinia, and GSAP.
          </p>
        </div>

        <div ref="ctaRef" class="mt-10 self-center lg:self-start lg:ml-8">
          <AnimatedButton to="/portfolio/" label="SEE MY WORKS" />
        </div>
      </div>

      <!-- Layered 7-part illustration stage (hidden below 1024px) -->
      <div
        class="hidden lg:block lg:col-span-7 relative w-full max-w-[440px] aspect-[100/115] mx-auto pointer-events-none select-none"
        aria-hidden="true"
      >
        <!-- Layer 3: Monitor screen with code -->
        <div
          ref="layer3Ref"
          class="absolute w-full aspect-square z-10 left-0 top-[-7.3%]"
        >
          <NuxtImg
            src="/images/illustrations/illustration-03.png"
            alt=""
            format="webp"
            fit="inside"
            width="470"
            height="470"
            sizes="470px"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
        </div>

        <!-- Layer 2: Desk and mug -->
        <div
          ref="layer2Ref"
          class="absolute w-full aspect-square z-20 left-0 top-[22.3%]"
        >
          <NuxtImg
            src="/images/illustrations/illustration-02.png"
            alt=""
            format="webp"
            fit="inside"
            width="470"
            height="470"
            sizes="470px"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
        </div>

        <!-- Layer 4: Top-left analytics window -->
        <div
          ref="layer4Ref"
          class="absolute w-full aspect-square z-30 left-[-25.2%] top-[-26.9%]"
        >
          <NuxtImg
            src="/images/illustrations/illustration-04.png"
            alt=""
            format="webp"
            fit="inside"
            width="470"
            height="470"
            sizes="470px"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
        </div>

        <!-- Layer 5: Top-right smiley UI window -->
        <div
          ref="layer5Ref"
          class="absolute w-full aspect-square z-30 left-[31.2%] top-[-26.9%]"
        >
          <NuxtImg
            src="/images/illustrations/illustration-05.png"
            alt=""
            format="webp"
            fit="inside"
            width="470"
            height="470"
            sizes="470px"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
        </div>

        <!-- Layer 6: Mid-left browser card -->
        <div
          ref="layer6Ref"
          class="absolute w-full aspect-square z-30 left-[-27.6%] top-[-5.1%]"
        >
          <NuxtImg
            src="/images/illustrations/illustration-06.png"
            alt=""
            format="webp"
            fit="inside"
            width="470"
            height="470"
            sizes="470px"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
        </div>

        <!-- Layer 7: Mid-right mini window -->
        <div
          ref="layer7Ref"
          class="absolute w-full aspect-square z-30 left-[27.7%] top-[-7.2%]"
        >
          <NuxtImg
            src="/images/illustrations/illustration-07.png"
            alt=""
            format="webp"
            fit="inside"
            width="470"
            height="470"
            sizes="470px"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
        </div>

        <!-- Layer 1: Developer sitting in chair (always visible first) -->
        <div
          ref="layer1Ref"
          class="absolute w-full aspect-square z-40 left-0 top-[17.1%]"
        >
          <NuxtImg
            src="/images/illustrations/illustration-01.png"
            alt=""
            format="webp"
            fit="inside"
            width="470"
            height="470"
            sizes="470px"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  </section>
</template>
