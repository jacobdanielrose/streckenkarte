<script setup lang="ts">
const props = defineProps<{
  mode: 'login' | 'signup'
}>()

const toast = useToast()
const route = useRoute()
const { schema, title, primaryText, linkText, linkTo, fields } = useAuthFormConfig(props.mode)

const signIn = useSignIn('email')
const signUp = useSignUp('email')

const isSignup = computed(() => props.mode === 'signup')

const authStatus = computed(() => isSignup.value ? signUp.status.value : signIn.status.value)
const authError = computed(() => isSignup.value ? signUp.error.value : signIn.error.value)

watch(authStatus, (status) => {
  if (status === 'error') {
    toast.add({
      title: isSignup.value ? 'Sign up failed' : 'Sign in failed',
      description: authError.value?.message ?? 'Something went wrong',
      color: 'error',
    })
  }
  if (status === 'success') {
    navigateTo(getSafeRedirect(route.query.redirect))
  }
})

async function onSubmit(event: { data: Record<string, unknown> }) {
  if (isSignup.value) {
    await signUp.execute(event.data)
  }
  else {
    await signIn.execute(event.data)
  }
}
</script>

<template>
  <UPageCard class="w-full max-w-sm">
    <UAuthForm
      :schema="schema"
      :fields="fields"
      :title="title"
      icon="i-lucide-train-front"
      :loading="authStatus === 'pending'"
      :submit="{ label: 'Continue' }"
      :on-submit="onSubmit"
    >
      <template #description>
        <p>
          {{ primaryText }}
          <ULink
            :to="linkTo"
            class="text-primary font-medium"
          >
            {{ linkText }}
          </ULink>
        </p>
      </template>
    </UAuthForm>
  </UPageCard>
</template>
