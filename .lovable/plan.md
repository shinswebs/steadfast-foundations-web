# Plan: Switch primary domain to curranconcrete.ca with .com redirect

## Goal
Make `curranconcrete.ca` the primary public domain and have `curranconcrete.com` automatically redirect to it.

## Current state
- Site is published and public.
- Connected custom domains: `curranconcrete.com` and `www.curranconcrete.com`.
- Lovable `.lovable.app` staging URL also exists.

## Steps

1. **Confirm ownership of the .ca domain**
   - Ensure you control `curranconcrete.ca` (and ideally `www.curranconcrete.ca`) through your registrar or DNS provider.
   - If it is not purchased yet, buy it first through your registrar.

2. **Add the .ca domain in Lovable**
   - Go to **Project Settings → Project section → Domains**.
   - Click **Connect Domain**.
   - Add `curranconcrete.ca`.
   - Repeat and add `www.curranconcrete.ca` as a separate entry.
   - Lovable will provide DNS records to add at your .ca registrar.

3. **Add DNS records at the .ca registrar**
   - Add the A records and TXT verification record Lovable supplies.
   - Typical records needed:
     - A record for `@` pointing to `185.158.133.1`
     - A record for `www` pointing to `185.158.133.1`
     - TXT record for `_lovable` with the verification value Lovable shows
   - Wait for DNS propagation (up to 72 hours, often much sooner).

4. **Verify the .ca domain in Lovable**
   - Lovable will detect the records and move the domain through Verifying → Setting up → Active.
   - Once Active, the .ca domain is serving the site.

5. **Set `curranconcrete.ca` as the Primary domain**
   - In **Project Settings → Domains**, set `curranconcrete.ca` as Primary.
   - Keep `www.curranconcrete.ca` connected if desired; it will redirect to the primary.
   - Keep `curranconcrete.com` and `www.curranconcrete.com` connected; Lovable will automatically redirect them to the new primary (`curranconcrete.ca`).

6. **Verify the redirect**
   - Visit `https://curranconcrete.com` and confirm it redirects to `https://curranconcrete.ca`.
   - Visit `https://www.curranconcrete.com` and confirm the same.

## What I can do vs. what you need to do
- **I can do**: open the Domains settings, add the .ca domain entries in Lovable, set the primary, and verify status once DNS is ready.
- **You need to do**: add the DNS records at your .ca registrar, because Lovable cannot log into your external DNS account.

## Notes
- Do not remove the .com domains from Lovable; keeping them connected is what enables the automatic redirect to the primary .ca domain.
- If you bought `curranconcrete.ca` through Lovable, DNS can be managed directly in the same Domains settings panel.
