<script setup lang="ts">
import { CONTACT_EMAIL, SOCIAL_LINKS } from '~/data/site'

const route = useRoute()
const drawerOpen = ref(false)

function closeDrawer() {
  drawerOpen.value = false
}

function toggleDrawer() {
  drawerOpen.value = !drawerOpen.value
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape' && drawerOpen.value) {
    closeDrawer()
  }
}

watch(
  () => route.fullPath,
  () => {
    closeDrawer()
  },
)

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <header class="w-full px-5 sm:px-8 lg:px-10 pt-5 pb-4 lg:pt-7 lg:pb-6">
    <!-- Desktop Header -->
    <div class="hidden lg:flex items-center justify-between gap-6">
      <div class="flex items-center gap-12 xl:gap-16">
        <NuxtLink
          to="/"
          class="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
          aria-label="Omonigho Kenneth Jimmy Home"
        >
          <BrandLogo class="h-6 w-auto" />
        </NuxtLink>

        <a
          :href="`mailto:${CONTACT_EMAIL}`"
          class="inline-flex items-center gap-2.5 text-sm font-bold text-gray-body dark:text-gray-200 hover:text-prime dark:hover:text-prime transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
        >
          <AppIcon
            name="envelope"
            class="h-4 w-4 shrink-0"
          />
          <span>{{ CONTACT_EMAIL }}</span>
        </a>

        <ThemeToggle />
      </div>

      <nav
        aria-label="Primary navigation"
        class="flex items-center gap-7"
      >
        <NuxtLink
          to="/portfolio/"
          class="nav-link-hover text-base font-medium text-gray-body dark:text-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
          active-class="text-prime dark:text-prime"
        >
          <AppIcon
            name="file-alt"
            class="h-4 w-4 shrink-0"
          />
          <span>Works</span>
        </NuxtLink>
        <NuxtLink
          to="/resume/"
          class="nav-link-hover text-base font-medium text-gray-body dark:text-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
          active-class="text-prime dark:text-prime"
        >
          <AppIcon
            name="user"
            class="h-4 w-4 shrink-0"
          />
          <span>Resume</span>
        </NuxtLink>
        <NuxtLink
          to="/shelf/"
          class="nav-link-hover text-base font-medium text-gray-body dark:text-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
          active-class="text-prime dark:text-prime"
        >
          <AppIcon
            name="book"
            class="h-4 w-4 shrink-0"
          />
          <span>Shelf</span>
        </NuxtLink>
      </nav>
    </div>

    <!-- Mobile Header -->
    <div class="flex lg:hidden items-center justify-between">
      <div class="flex items-center gap-16 sm:gap-24">
        <NuxtLink
          to="/"
          class="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prime rounded"
          aria-label="Omonigho Kenneth Jimmy Home"
        >
          <BrandLogo class="h-6 w-auto" />
        </NuxtLink>

        <ThemeToggle />
      </div>

      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded text-gray-body dark:text-light hover:text-prime transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime"
        :aria-expanded="drawerOpen"
        aria-controls="mobile-nav-drawer"
        aria-label="Open navigation menu"
        @click="toggleDrawer"
      >
        <AppIcon
          name="bars"
          class="h-6 w-6"
        />
      </button>
    </div>

    <!-- Mobile Drawer -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-250 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="drawerOpen"
          class="fixed inset-0 z-50 bg-black/50 lg:hidden"
          @click="closeDrawer"
        />
      </Transition>

      <Transition
        enter-active-class="transition-transform duration-300 ease-out"
        enter-from-class="-translate-x-full"
        enter-to-class="translate-x-0"
        leave-active-class="transition-transform duration-250 ease-in"
        leave-from-class="translate-x-0"
        leave-to-class="-translate-x-full"
      >
        <aside
          v-if="drawerOpen"
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          class="fixed inset-y-0 left-0 z-50 w-2/3 max-w-xs bg-white dark:bg-[#161b22] shadow-2xl p-6 flex flex-col justify-between lg:hidden"
        >
          <div>
            <div class="flex items-center justify-between mb-8">
              <NuxtLink
                to="/"
                aria-label="Omonigho Kenneth Jimmy Home"
                @click="closeDrawer"
              >
                <BrandLogo class="h-6 w-auto" />
              </NuxtLink>
              <button
                type="button"
                class="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-body dark:text-light hover:text-prime transition-colors cursor-pointer"
                aria-label="Close navigation menu"
                @click="closeDrawer"
              >
                <AppIcon
                  name="times"
                  class="h-5 w-5"
                />
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              class="flex flex-col gap-5"
            >
              <a
                :href="`mailto:${CONTACT_EMAIL}`"
                class="inline-flex items-center gap-3 text-base font-medium text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
                @click="closeDrawer"
              >
                <AppIcon
                  name="envelope"
                  class="h-4 w-4 shrink-0"
                />
                <span>Email</span>
              </a>
              <NuxtLink
                to="/resume/"
                class="inline-flex items-center gap-3 text-base font-medium text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
                active-class="text-prime dark:text-prime"
                @click="closeDrawer"
              >
                <AppIcon
                  name="user"
                  class="h-4 w-4 shrink-0"
                />
                <span>Resume</span>
              </NuxtLink>
              <NuxtLink
                to="/portfolio/"
                class="inline-flex items-center gap-3 text-base font-medium text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
                active-class="text-prime dark:text-prime"
                @click="closeDrawer"
              >
                <AppIcon
                  name="file-alt"
                  class="h-4 w-4 shrink-0"
                />
                <span>Works</span>
              </NuxtLink>
              <NuxtLink
                to="/shelf/"
                class="inline-flex items-center gap-3 text-base font-medium text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
                active-class="text-prime dark:text-prime"
                @click="closeDrawer"
              >
                <AppIcon
                  name="book"
                  class="h-4 w-4 shrink-0"
                />
                <span>Shelf</span>
              </NuxtLink>
            </nav>
          </div>

          <div class="pt-6 border-t border-gray-200 dark:border-gray-700 flex items-center gap-5">
            <a
              :href="SOCIAL_LINKS.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
            >
              <AppIcon
                name="linkedin"
                class="h-5 w-5"
              />
            </a>
            <a
              :href="SOCIAL_LINKS.github"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
            >
              <AppIcon
                name="github"
                class="h-5 w-5"
              />
            </a>
            <a
              :href="SOCIAL_LINKS.x"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              class="text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
            >
              <AppIcon
                name="x"
                class="h-5 w-5"
              />
            </a>
            <a
              :href="SOCIAL_LINKS.instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="text-gray-body dark:text-gray-200 hover:text-prime transition-colors"
            >
              <AppIcon
                name="instagram"
                class="h-5 w-5"
              />
            </a>
          </div>
        </aside>
      </Transition>
    </Teleport>
  </header>
</template>
