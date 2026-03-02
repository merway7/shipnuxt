// Email templates for transactional emails
// CUSTOMIZE: Update the app name, colors, and copy to match your brand

const APP_NAME = 'ShipNuxt' // CUSTOMIZE: Your app name

function layout(content: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body style="margin: 0; padding: 0; background-color: #f9fafb; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 560px; margin: 0 auto; padding: 40px 20px;">
    <div style="background: white; border-radius: 8px; padding: 40px; border: 1px solid #e5e7eb;">
      ${content}
    </div>
    <div style="text-align: center; padding: 20px; color: #9ca3af; font-size: 12px;">
      &copy; ${new Date().getFullYear()} ${APP_NAME}. All rights reserved.
    </div>
  </div>
</body>
</html>`
}

export function welcomeEmail(name: string): { subject: string; html: string } {
  return {
    subject: `Welcome to ${APP_NAME}!`,
    html: layout(`
      <h1 style="margin: 0 0 16px; font-size: 24px; color: #111827;">Welcome, ${name}!</h1>
      <p style="margin: 0 0 16px; color: #4b5563; line-height: 1.6;">
        Thanks for signing up. Your account is ready to go.
      </p>
      <p style="margin: 0 0 24px; color: #4b5563; line-height: 1.6;">
        Head to your dashboard to get started:
      </p>
      <div style="text-align: center; margin: 24px 0;">
        <a href="{{dashboardUrl}}" style="display: inline-block; padding: 12px 32px; background: #16a34a; color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Go to Dashboard
        </a>
      </div>
      <p style="margin: 24px 0 0; color: #9ca3af; font-size: 13px;">
        If you didn't create this account, you can safely ignore this email.
      </p>
    `),
  }
}

export function verifyEmail(name: string, verificationUrl: string): { subject: string; html: string } {
  return {
    subject: `Verify your email — ${APP_NAME}`,
    html: layout(`
      <h1 style="margin: 0 0 16px; font-size: 24px; color: #111827;">Verify your email</h1>
      <p style="margin: 0 0 16px; color: #4b5563; line-height: 1.6;">
        Hi ${name}, click the button below to verify your email address:
      </p>
      <div style="text-align: center; margin: 24px 0;">
        <a href="${verificationUrl}" style="display: inline-block; padding: 12px 32px; background: #16a34a; color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Verify Email
        </a>
      </div>
      <p style="margin: 16px 0 0; color: #9ca3af; font-size: 13px;">
        This link expires in 24 hours. If you didn't sign up, ignore this email.
      </p>
      <p style="margin: 8px 0 0; color: #9ca3af; font-size: 12px; word-break: break-all;">
        ${verificationUrl}
      </p>
    `),
  }
}

export function resetPasswordEmail(name: string, resetUrl: string): { subject: string; html: string } {
  return {
    subject: `Reset your password — ${APP_NAME}`,
    html: layout(`
      <h1 style="margin: 0 0 16px; font-size: 24px; color: #111827;">Reset your password</h1>
      <p style="margin: 0 0 16px; color: #4b5563; line-height: 1.6;">
        Hi ${name}, we received a request to reset your password. Click the button below:
      </p>
      <div style="text-align: center; margin: 24px 0;">
        <a href="${resetUrl}" style="display: inline-block; padding: 12px 32px; background: #16a34a; color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Reset Password
        </a>
      </div>
      <p style="margin: 16px 0 0; color: #9ca3af; font-size: 13px;">
        This link expires in 1 hour. If you didn't request a password reset, you can safely ignore this email.
      </p>
      <p style="margin: 8px 0 0; color: #9ca3af; font-size: 12px; word-break: break-all;">
        ${resetUrl}
      </p>
    `),
  }
}

export function subscriptionConfirmation(name: string, plan: string): { subject: string; html: string } {
  return {
    subject: `Subscription confirmed — ${APP_NAME}`,
    html: layout(`
      <h1 style="margin: 0 0 16px; font-size: 24px; color: #111827;">You're on the ${plan} plan!</h1>
      <p style="margin: 0 0 16px; color: #4b5563; line-height: 1.6;">
        Hi ${name}, your subscription to the <strong>${plan}</strong> plan is now active.
      </p>
      <p style="margin: 0 0 24px; color: #4b5563; line-height: 1.6;">
        You now have access to all ${plan} features. Manage your subscription anytime from your billing page.
      </p>
      <div style="text-align: center; margin: 24px 0;">
        <a href="{{billingUrl}}" style="display: inline-block; padding: 12px 32px; background: #16a34a; color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Manage Subscription
        </a>
      </div>
    `),
  }
}

export function subscriptionCanceled(name: string, endDate: string): { subject: string; html: string } {
  return {
    subject: `Subscription canceled — ${APP_NAME}`,
    html: layout(`
      <h1 style="margin: 0 0 16px; font-size: 24px; color: #111827;">Subscription canceled</h1>
      <p style="margin: 0 0 16px; color: #4b5563; line-height: 1.6;">
        Hi ${name}, your subscription has been canceled. You'll continue to have access until <strong>${endDate}</strong>.
      </p>
      <p style="margin: 0 0 24px; color: #4b5563; line-height: 1.6;">
        Changed your mind? You can resubscribe anytime from your billing page.
      </p>
      <div style="text-align: center; margin: 24px 0;">
        <a href="{{billingUrl}}" style="display: inline-block; padding: 12px 32px; background: #16a34a; color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Resubscribe
        </a>
      </div>
    `),
  }
}
