<template>
  <div class="max-w-2xl">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
      <p class="mt-1 text-gray-600 dark:text-gray-400">
        Manage your account settings and preferences.
      </p>
    </div>

    <div class="space-y-8">
      <!-- Profile section -->
      <UCard>
        <template #header>
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Profile</h2>
        </template>

        <UForm :state="profileForm" class="space-y-4" @submit="handleUpdateProfile">
          <UFormField label="Name" name="name">
            <UInput v-model="profileForm.name" placeholder="Your name" size="lg" />
          </UFormField>

          <UFormField label="Email" name="email">
            <UInput v-model="profileForm.email" type="email" placeholder="you@example.com" size="lg" />
          </UFormField>

          <div class="flex justify-end">
            <UButton type="submit" :loading="savingProfile">
              Save changes
            </UButton>
          </div>
        </UForm>
      </UCard>

      <!-- Password section -->
      <UCard>
        <template #header>
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Change Password</h2>
        </template>

        <UForm :state="passwordForm" :validate="validatePassword" class="space-y-4" @submit="handleChangePassword">
          <UFormField label="Current Password" name="currentPassword">
            <UInput
              v-model="passwordForm.currentPassword"
              type="password"
              placeholder="Enter current password"
              autocomplete="current-password"
              size="lg"
            />
          </UFormField>

          <UFormField label="New Password" name="newPassword">
            <UInput
              v-model="passwordForm.newPassword"
              type="password"
              placeholder="At least 8 characters"
              autocomplete="new-password"
              size="lg"
            />
          </UFormField>

          <UFormField label="Confirm New Password" name="confirmPassword">
            <UInput
              v-model="passwordForm.confirmPassword"
              type="password"
              placeholder="Confirm new password"
              autocomplete="new-password"
              size="lg"
            />
          </UFormField>

          <div class="flex justify-end">
            <UButton type="submit" :loading="savingPassword">
              Update password
            </UButton>
          </div>
        </UForm>
      </UCard>

      <!-- Danger zone -->
      <UCard class="border-red-200 dark:border-red-900">
        <template #header>
          <h2 class="text-lg font-semibold text-red-600 dark:text-red-400">Danger Zone</h2>
        </template>

        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-900 dark:text-white">Delete account</p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Permanently delete your account and all associated data.
            </p>
          </div>
          <UButton
            color="error"
            variant="outline"
            :loading="deleting"
            @click="showDeleteConfirm = true"
          >
            Delete account
          </UButton>
        </div>

        <!-- Delete confirmation modal -->
        <UModal v-model:open="showDeleteConfirm">
          <template #content>
            <div class="p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Are you sure?
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">
                This action cannot be undone. All your data will be permanently deleted.
              </p>
              <div class="flex justify-end gap-3">
                <UButton variant="outline" color="neutral" @click="showDeleteConfirm = false">
                  Cancel
                </UButton>
                <UButton color="error" :loading="deleting" @click="handleDeleteAccount">
                  Delete my account
                </UButton>
              </div>
            </div>
          </template>
        </UModal>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth',
})

const { user, updateUser, changePassword, deleteAccount, signOut } = useAuth()
const toast = useToast()

const savingProfile = ref(false)
const savingPassword = ref(false)
const deleting = ref(false)
const showDeleteConfirm = ref(false)

const profileForm = reactive({
  name: user.value?.name || '',
  email: user.value?.email || '',
})

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

// Sync profile form when user data loads
watch(user, (u) => {
  if (u) {
    profileForm.name = u.name || ''
    profileForm.email = u.email || ''
  }
}, { immediate: true })

function validatePassword(state: typeof passwordForm) {
  const errors = []
  if (!state.currentPassword) errors.push({ path: 'currentPassword', message: 'Current password is required' })
  if (!state.newPassword) errors.push({ path: 'newPassword', message: 'New password is required' })
  if (state.newPassword.length < 8) errors.push({ path: 'newPassword', message: 'Password must be at least 8 characters' })
  if (state.newPassword !== state.confirmPassword) errors.push({ path: 'confirmPassword', message: 'Passwords do not match' })
  return errors
}

async function handleUpdateProfile() {
  savingProfile.value = true
  try {
    const result = await updateUser({ name: profileForm.name, email: profileForm.email })
    if (result?.error) {
      toast.add({ title: 'Update failed', description: result.error.message, color: 'error' })
      return
    }
    toast.add({ title: 'Profile updated', description: 'Your profile has been saved', color: 'success' })
  } catch {
    toast.add({ title: 'Update failed', description: 'An unexpected error occurred', color: 'error' })
  } finally {
    savingProfile.value = false
  }
}

async function handleChangePassword() {
  savingPassword.value = true
  try {
    const result = await changePassword(passwordForm.currentPassword, passwordForm.newPassword)
    if (result?.error) {
      toast.add({ title: 'Update failed', description: result.error.message, color: 'error' })
      return
    }
    toast.add({ title: 'Password updated', description: 'Your password has been changed', color: 'success' })
    passwordForm.currentPassword = ''
    passwordForm.newPassword = ''
    passwordForm.confirmPassword = ''
  } catch {
    toast.add({ title: 'Update failed', description: 'An unexpected error occurred', color: 'error' })
  } finally {
    savingPassword.value = false
  }
}

async function handleDeleteAccount() {
  deleting.value = true
  try {
    await deleteAccount()
    await signOut()
    navigateTo('/')
  } catch {
    toast.add({ title: 'Delete failed', description: 'Could not delete your account', color: 'error' })
  } finally {
    deleting.value = false
    showDeleteConfirm.value = false
  }
}
</script>
