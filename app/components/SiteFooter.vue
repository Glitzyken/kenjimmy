<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="mx-auto max-w-[72rem] px-5 sm:px-8 lg:px-0 pt-10 pb-8">
    <div class="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6">
      <NuxtLink
        to="/"
        aria-label="Omonigho Kenneth Jimmy Home"
        class="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
      >
        <BrandLogo class="h-5 w-auto" />
      </NuxtLink>

      <nav
        aria-label="Footer navigation"
        class="flex items-center gap-8 text-xs font-medium tracking-wider uppercase text-gray-body dark:text-gray-300"
      >
        <NuxtLink
          to="/portfolio/"
          class="nav-link-hover"
        >
          Works
        </NuxtLink>
        <NuxtLink
          to="/resume/"
          class="nav-link-hover"
        >
          Resume
        </NuxtLink>
        <NuxtLink
          to="/shelf/"
          class="nav-link-hover"
        >
          Shelf
        </NuxtLink>
      </nav>

      <p class="text-xs uppercase tracking-wide text-gray-body dark:text-gray-400">
        © {{ currentYear }} ken. all rights reserved
      </p>
    </div>

    <!-- Signature 4-colour bar: red, gold, prime-light, blue -->
    <div
      class="flex h-2.5 w-full overflow-hidden rounded-xs"
      aria-hidden="true"
    >
      <span class="flex-1 bg-prime" />
      <span class="flex-1 bg-gold" />
      <span class="flex-1 bg-prime-light" />
      <span class="flex-1 bg-secondary" />
    </div>
  </footer>
</template>
