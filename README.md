# NEXWAVE Landing Page

A cinematic Next.js landing page for NEXWAVE with the uploaded logo, brand-led storytelling, animated sections, OTP registration, duplicate prevention and member export.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Without SMTP credentials, verification codes are printed in the console for local testing. In production, set the variables from `.env.example`.

## Production Setup

Create two Supabase tables:

### 1. Members table

```sql
create table members (
  email text primary key,
  full_name text not null,
  instagram text not null,
  creative_field text not null,
  verified boolean default false,
  verified_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

### 2. OTP codes table

```sql
create table otp_codes (
  email text primary key,
  code text not null,
  expires_at timestamptz not null,
  attempts int default 0
);
```

## Environment Variables

Set these on Vercel:

| Variable | What it is |
|---|---|
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key |
| `SMTP_HOST` | `smtp-relay.brevo.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | Your Brevo SMTP login email |
| `SMTP_PASS` | Your Brevo SMTP master password |
| `EMAIL_FROM` | "Nexwave <youremail@gmail.com>" |
| `ADMIN_EXPORT_TOKEN` | Any password you make up |
| `NEXT_PUBLIC_SITE_URL` | Your website URL |

## Admin Export

Export verified and pending members as CSV:

```
/api/admin/export?token=YOUR_ADMIN_EXPORT_TOKEN
```

## Brevo SMTP Setup (Free, No Domain Needed)

1. Go to https://brevo.com and create a free account
2. Go to **Transactional** → **SMTP** in the left sidebar
3. Copy the Server, Port, Login, and Master Password
4. Add them to your environment variables above
5. That's it. No domain purchase needed.
