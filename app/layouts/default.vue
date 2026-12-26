<template>
  <div class="min-h-screen bg-light dark:bg-noir text-gray-body dark:text-gray-200 transition-colors duration-200 lg:px-6 lg:pt-10 lg:pb-2">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-prime focus:px-4 focus:py-2 focus:text-white focus:font-bold"
    >
      Skip to content
    </a>

    <div class="mx-auto max-w-[72rem] bg-white dark:bg-[#161b22] lg:rounded-lg lg:shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:lg:shadow-[0_20px_50px_rgba(0,0,0,0.5)] min-h-[calc(100vh-10rem)]">
      <SiteHeader />

      <div class="flex">
        <SocialRail />

        <main
          id="main-content"
          class="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 pb-14 lg:pb-16"
        >
          <slot />
        </main>
      </div>
    </div>

    <SiteFooter />
    <AppToast />
  </div>
</template>
