<script setup lang="ts">
const open = ref(true)

function handleClose() {
  open.value = false
  navigateTo('/')
}
</script>

<template>
  <USidebar
    v-model:open="open"
    transition
    side="right"
    title="Journeys"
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
        <span class="text-sm font-semibold">My Journeys</span>
      </div>
    </template>

    <template #default>
      <UButton
        color="primary"
        class="w-full justify-center mt-3"
        variant="solid"
        trailing-icon="i-lucide-plus"
        @click="navigateTo('/journeys/new')"
      >
        New Journey
      </UButton>
    </template>
  </USidebar>
</template>
