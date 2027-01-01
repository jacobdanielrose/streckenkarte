<script setup lang="ts">
const model = defineModel<boolean>('open', { default: true })

const { getItems, user, userItems } = useAppSidebar()
</script>

<template>
  <USidebar
    v-model:open="model"
    collapsible="icon"
    rail
    :ui="{
      container: 'h-full',
      inner: 'bg-elevated/25 divide-transparent',
      body: 'py-0',
    }"
  >
    <template #header>
      <NuxtLink
        to="/"
        class="flex items-center gap-2 px-2 py-3 text-lg
        font-semibold focus-visible:outline-3 outline-primary/25 rounded-md overflow-hidden"
      >
        <UIcon
          name="andrsrxn:train"
          class="size-5 shrink-0"
        />
        <span class="truncate">Streckenkarte</span>
      </NuxtLink>
    </template>

    <template #default="{ state }">
      <UNavigationMenu
        :key="state"
        :items="getItems(state)"
        orientation="vertical"
        :ui="{ link: 'p-1.5 overflow-hidden' }"
      />
    </template>

    <template #footer>
      <UDropdownMenu
        :items="userItems"
        :content="{ align: 'center', collisionPadding: 12 }"
        :ui="{ content: 'w-(--reka-dropdown-menu-trigger-width) min-w-48' }"
      >
        <UButton
          :label="user?.name ?? 'User'"
          trailing-icon="i-lucide-chevrons-up-down"
          color="neutral"
          variant="ghost"
          square
          class="w-full data-[state=open]:bg-elevated overflow-hidden"
          :ui="{
            trailingIcon: 'text-dimmed ms-auto',
          }"
        />
      </UDropdownMenu>
    </template>
  </USidebar>
</template>
