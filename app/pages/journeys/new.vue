<script setup lang="ts">
const open = ref(true)

function handleClose() {
  navigateTo('/journeys')
}
</script>

<template>
  <USidebar
    v-model:open="open"
    transition
    side="right"
    title="New Journey"
    :ui="{
      container: 'h-full',
      inner: 'bg-elevated/25 divide-transparent',
      body: 'py-0 overflow-y-auto',
    }"
  >
    <template #header>
      <div class="flex items-center gap-2 px-3 py-3">
        <UButton
          icon="i-lucide-arrow-left"
          color="neutral"
          variant="ghost"
          size="xs"
          @click="handleClose"
        />
        <span class="text-sm font-semibold">New Journey</span>
      </div>
    </template>
  </USidebar>
</template>
