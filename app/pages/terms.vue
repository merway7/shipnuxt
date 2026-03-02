<script setup lang="ts">
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="max-w-3xl mx-auto px-6 py-16">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">Terms of Service</h1>

    <div class="prose dark:prose-invert max-w-none">
      <p class="text-gray-600 dark:text-gray-400">
        <!-- CUSTOMIZE: Replace with your terms of service -->
        Last updated: {{ new Date().toLocaleDateString() }}
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and using this service, you accept and agree to be bound by these terms.</p>

      <h2>2. Use of Service</h2>
      <p>You agree to use the service only for lawful purposes and in accordance with these terms.</p>

      <h2>3. Account Responsibilities</h2>
      <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>

      <h2>4. Payment Terms</h2>
      <p>Subscription fees are billed in advance on a monthly basis. You may cancel at any time, and your subscription will remain active until the end of the current billing period.</p>

      <h2>5. Limitation of Liability</h2>
      <p>The service is provided "as is" without warranties of any kind, either express or implied.</p>

      <h2>6. Changes to Terms</h2>
      <p>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of modified terms.</p>

      <h2>7. Contact</h2>
      <p>Questions about these terms? Contact us at <strong>your-email@example.com</strong>.</p>
    </div>
  </div>
</template>
