export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },

  modules: ['@nuxt/ui'],

  runtimeConfig: {
    authSecret: process.env.AUTH_SECRET,
    databaseUrl: process.env.DATABASE_URL,
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    },
    stripe: {
      secretKey: process.env.STRIPE_SECRET_KEY,
      webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
      priceIdPro: process.env.STRIPE_PRICE_ID_PRO,
      priceIdBusiness: process.env.STRIPE_PRICE_ID_BUSINESS,
    },
    resend: {
      apiKey: process.env.RESEND_API_KEY,
      emailFrom: process.env.EMAIL_FROM,
    },
    public: {
      appUrl: process.env.NUXT_PUBLIC_APP_URL || 'http://localhost:3000',
    },
  },

  compatibilityDate: '2025-01-01',
})
