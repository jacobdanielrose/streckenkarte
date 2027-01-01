export function useAuthFormConfig(mode: 'login' | 'signup') {
  const isSignup = computed(() => mode === 'signup')

  const schema = computed(() => isSignup.value ? authSignupSchema : authLoginSchema)

  const title = computed(() => isSignup.value ? 'Create your account' : 'Welcome Bank')
  const primaryText = computed(() => isSignup.value ? 'Already have an account?' : 'Don\'t have an account?')
  const linkText = computed(() => isSignup.value ? 'Sign in' : 'Sign up')
  const linkTo = computed(() => isSignup.value ? '/login' : '/signup')

  const fields: AuthFormField[] = [
    ...(isSignup.value
      ? [{
          name: 'name',
          label: 'Name',
          type: 'text',
          placeholder: 'Enter your name',
          required: true,
        } as AuthFormField]
      : []),
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'Enter your email',
      required: true,
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      placeholder: isSignup.value ? 'Create a password' : 'Enter your password',
      required: true,
    },
  ]

  return {
    schema,
    title,
    primaryText,
    linkText,
    linkTo,
    fields,
  }
}
