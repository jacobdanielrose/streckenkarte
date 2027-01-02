import type { NavigationMenuItem } from '#ui/components/NavigationMenu.vue'
import type { DropdownMenuItem } from '#ui/components/DropdownMenu.vue'

export function useAppSidebar() {
  const colorMode = useColorMode()

  const journeyCount = ref(0)

  function getItems(state: 'collapsed' | 'expanded') {
    return [
      {
        label: 'Journeys',
        icon: 'i-lucide-train',
        badge: state === 'expanded' ? journeyCount.value : undefined,
        to: '/journeys',
      },
      {
        label: 'Favorites',
        icon: 'i-lucide-star',
        label: state === 'expanded' ? 'Favorites' : '',
      },
    ] satisfies NavigationMenuItem[]
  }

  const { user, signOut } = useUserSession()

  async function handleLogout() {
    await signOut({
      onSuccess: () => navigateTo('/login', { reload: true }),
    })
  }

  const userItems = computed<DropdownMenuItem[][]>(() => [
    [
      {
        label: 'Profile',
        icon: 'i-lucide-user',
      },
      {
        label: 'Settings',
        icon: 'i-lucide-settings',
        to: '/settings',
      },
    ],
    [
      {
        label: 'Appearance',
        icon: 'i-lucide-sun-moon',
        children: [
          {
            label: 'Light',
            icon: 'i-lucide-sun',
            type: 'checkbox',
            checked: colorMode.value === 'light',
            onUpdateChecked(checked: boolean) {
              if (checked) {
                colorMode.preference = 'light'
              }
            },
            onSelect(e: Event) {
              e.preventDefault()
            },
          },
          {
            label: 'Dark',
            icon: 'i-lucide-moon',
            type: 'checkbox',
            checked: colorMode.value === 'dark',
            onUpdateChecked(checked: boolean) {
              if (checked) {
                colorMode.preference = 'dark'
              }
            },
            onSelect(e: Event) {
              e.preventDefault()
            },
          },
        ],
      },
    ],
    [
      {
        label: 'Log out',
        icon: 'i-lucide-log-out',
        onSelect: handleLogout,
      },
    ],
  ])

  return {
    getItems,
    user,
    userItems,
  }
}
