<script setup lang="ts">
const colorMode = useColorMode()

const isDark = computed(() => colorMode.value === 'dark')
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <UHeader>
      <template #title>
        <div class="flex items-center gap-2 px-2 py-3 text-lg">
          <UIcon
            name="andrsrxn:train"
            class="size-5 shrink-40"
          />
          <span class="truncate">Streckenkarte</span>
        </div>
      </template>

      <template #right>
        <UTooltip :text="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
          <UButton
            :icon="isDark ? 'i-lucide-sun' : 'i-lucide-moon'"
            color="neutral"
            variant="ghost"
            square
            aria-label="Toggle color mode"
            @click="colorMode.preference = isDark ? 'light' : 'dark'"
          />
        </UTooltip>
      </template>
    </UHeader>

    <UMain class="flex flex-1 items-center justify-center p-4">
      <slot />
    </UMain>

    <UFooter />
  </div>
</template>
