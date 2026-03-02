<script setup lang="ts">
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="max-w-3xl mx-auto px-6 py-16">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">Privacy Policy</h1>

    <div class="prose dark:prose-invert max-w-none">
      <p class="text-gray-600 dark:text-gray-400">
        <!-- CUSTOMIZE: Replace with your privacy policy -->
        Last updated: {{ new Date().toLocaleDateString() }}
      </p>

      <h2>1. Information We Collect</h2>
      <p>We collect information you provide directly: name, email address, and payment information when you subscribe.</p>

      <h2>2. How We Use Your Information</h2>
      <p>We use your information to provide and improve the service, process payments, and send transactional emails.</p>

      <h2>3. Data Storage</h2>
      <p>Your data is stored securely and we take reasonable measures to protect it from unauthorized access.</p>

      <h2>4. Third-Party Services</h2>
      <p>We use Stripe for payment processing and Resend for transactional emails. These services have their own privacy policies.</p>

      <h2>5. Cookies</h2>
      <p>We use essential cookies for authentication and session management. No tracking cookies are used.</p>

      <h2>6. Your Rights</h2>
      <p>You may request deletion of your account and associated data at any time through the settings page.</p>

      <h2>7. Contact</h2>
      <p>Privacy questions? Contact us at <strong>your-email@example.com</strong>.</p>
    </div>
  </div>
</template>
