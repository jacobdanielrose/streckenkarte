<script setup lang="ts">
const open = ref(true)
</script>

<template>
  <div class="flex h-screen">
    <AppSidebar v-model:open="open" />

    <div class="flex-1 flex flex-col min-w-0">
      <div class="h-(--ui-header-height) shrink-0 flex items-center px-4 border-b border-default">
        <UButton
          icon="i-lucide-panel-left"
          color="neutral"
          variant="ghost"
          aria-label="Toggle sidebar"
          @click="open = !open"
        />
      </div>

      <div class="flex flex-1 min-h-1">
        <div class="flex-1 min-w-0 relative">
          <MapView class="absolute inset-0" />
        </div>
        <slot />
      </div>
    </div>
  </div>
</template>
