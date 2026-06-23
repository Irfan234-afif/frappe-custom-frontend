<script setup lang="ts">
import { ref } from 'vue'
import CompanyLogo from '@/components/icons/CompanyLogo.vue'
import Input from '@/components/ui/input/Input.vue'
import Button from '@/components/ui/button/Button.vue'
import Loader from '@/components/ui/loader/Loader.vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/components/lib/auth'

const router = useRouter()
const { login, resetPassword, state } = useAuth()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const showForgotPassword = ref(false)

const clearError = () => {
  errorMessage.value = ''
  successMessage.value = ''
}

const toggleForgotPassword = () => {
  showForgotPassword.value = !showForgotPassword.value
  clearError()
  email.value = ''
  password.value = ''
}

const handleSubmit = async () => {
  clearError()
  if (!email.value || !password.value) {
    errorMessage.value = 'Please enter your email and password.'
    return
  }
  const success = await login(email.value, password.value)
  if (success) {
    const redirect = router.currentRoute.value.query.redirect as string
    router.replace(redirect || '/')
  } else {
    errorMessage.value = 'Invalid credentials. Please try again.'
  }
}

const handleResetPassword = async () => {
  clearError()
  if (!email.value) {
    errorMessage.value = 'Please enter your email address.'
    return
  }
  try {
    await resetPassword(email.value)
    successMessage.value = 'Reset link sent! Please check your email.'
  } catch (error: any) {
    errorMessage.value = error?.message || 'Failed to send reset link. Please try again.'
  }
}
</script>

<template>
  <div class="min-h-screen flex bg-primary-dark">
    <Loader v-if="state.isLoading" />

    <div class="flex flex-col w-full">
      <div class="flex-1 flex flex-col items-center justify-center p-6">
        <div class="w-full max-w-sm space-y-8">

          <CompanyLogo class="text-white mb-2" />

          <h1 class="font-semibold text-3xl text-white tracking-tight">
            Application Portal
          </h1>

          <!-- Login Form -->
          <div v-if="!showForgotPassword">
            <form @submit.prevent="handleSubmit" class="space-y-4">
              <Input
                v-model="email"
                @input="clearError"
                placeholder="Email or username"
                variant="dark"
                type="text"
              />

              <div class="relative">
                <Input
                  v-model="password"
                  @input="clearError"
                  placeholder="Password"
                  variant="dark"
                  :type="showPassword ? 'text' : 'password'"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                >
                  {{ showPassword ? 'Hide' : 'Show' }}
                </button>
              </div>

              <div v-if="errorMessage" class="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded text-sm">
                {{ errorMessage }}
              </div>

              <Button type="submit" class="w-full !rounded !h-11 !text-white !font-semibold">
                Sign in
              </Button>
            </form>

            <div class="mt-4">
              <button
                type="button"
                @click="toggleForgotPassword"
                class="text-white/60 text-sm hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <!-- Forgot Password Form -->
          <div v-else>
            <div class="mb-6">
              <h2 class="text-white text-lg font-semibold mb-2">Reset Password</h2>
              <p class="text-white/70 text-sm">Enter your email and we'll send you a reset link.</p>
            </div>

            <form @submit.prevent="handleResetPassword" class="space-y-4">
              <Input
                v-model="email"
                @input="clearError"
                placeholder="Enter your email"
                variant="dark"
                type="email"
              />

              <div v-if="errorMessage" class="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded text-sm">
                {{ errorMessage }}
              </div>

              <div v-if="successMessage" class="bg-green-500/20 border border-green-500/50 text-green-200 px-4 py-3 rounded text-sm">
                {{ successMessage }}
              </div>

              <Button type="submit" class="w-full !rounded !h-11 !text-white !font-semibold" :disabled="!!successMessage">
                Send Reset Link
              </Button>

              <button
                type="button"
                @click="toggleForgotPassword"
                class="w-full bg-transparent border border-white/20 rounded h-11 text-white font-semibold hover:bg-white/10 transition-colors cursor-pointer"
              >
                Back to Login
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>
