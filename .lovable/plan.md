## Goal

Drop the internal "new quote" email to `hello@curranconcrete.com`. New quote requests will continue to land in your Airtable base (where you'll review them), and the customer will still get their branded confirmation email.

## Changes

1. **`src/lib/quote-submit.functions.ts`** — remove the block that enqueues the `quote-notification` email and the `QuoteNotificationEmail` import. Keep:
   - The Airtable POST (already there).
   - The customer confirmation email to whoever submitted the form.

2. **`src/lib/email-templates/quote-notification.tsx`** — delete (no longer used).

3. **`src/lib/email-templates/registry.ts`** — remove the `quote-notification` entry and its import.

## What stays the same

- Quote form → Airtable record (your source of truth).
- Customer → confirmation email from `noreply@curranconcrete.com`.
- Auth email templates (signup, password reset, etc.) — still ready for whenever you add login.
- `notify.curranconcrete.com` sender domain — still active.

## Where to view submissions

Open your Airtable base directly (or the Airtable mobile app). Every new request shows up as a row with name, email, phone, address, project type, timeline, and details.

## Optional next step (not part of this plan)

If you later want a ping when a new row appears, Airtable has a built-in automation: **Automations → "When a record is created" → "Send email"** — no code needed, sends from Airtable to any address you already check. Happy to walk you through it after this is done.
