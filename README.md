# FinUs

FinUs is a privacy-first personal and shared household finance app built with Next.js and Supabase.

## Run locally

1. Install Node.js 20 or later and run `npm install`.
2. Copy the Supabase URL and publishable key into `.env.local`.
3. Run the SQL in `supabase/migrations/001_initial_schema.sql` using the Supabase SQL Editor or the Supabase CLI.
   If email sign-up reports `Database error saving new user`, run `supabase/migrations/002_repair_auth_profile_trigger.sql` immediately afterward.
4. Start the app with `npm run dev`.

## Architecture

- `app/` contains App Router pages and global styles.
- `components/dashboard.tsx` provides the responsive dashboard and transaction entry flow.
- `utils/supabase/` contains browser, server, and middleware clients.
- `supabase/migrations/` contains the database schema, category seed data, and RLS policies.
- `lib/export-excel.ts` contains the formatted Excel workbook exporter.

## Security

The browser only receives the Supabase publishable key. Apply the provided RLS policies before handling real financial data. Never add service-role credentials to `NEXT_PUBLIC_*` variables.

Maintained by [Yaffazka Afazillah Wijaya](https://www.instagram.com/yaffawijaya/).
