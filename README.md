# Bateric Chat

A cross-platform messaging app starter built with Expo (web + Android + iOS) and Supabase (authentication, PostgreSQL, Row Level Security, and Realtime).

## 1. What is included

- Email/password sign-up and sign-in
- User profiles created automatically at registration
- User directory
- One-to-one text conversations
- Realtime message refresh
- Row Level Security policies for private conversations
- Responsive Expo app that runs on web and mobile

This is a starter implementation, not yet a production launch. Group chats, push notifications, voice notes, media uploads, password reset, moderation/reporting, and end-to-end encryption are not implemented yet.

## 2. Create the backend

1. Create a project at https://supabase.com/
2. Open **SQL Editor** in the Supabase dashboard.
3. Paste and run `supabase/schema.sql`.
4. In **Project Settings > API**, copy the Project URL and `anon` / publishable key.
5. Copy `.env.example` to `.env` and fill in the values:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Never put a Supabase `service_role` key in this app. The anon/publishable key is designed for client use with correctly configured Row Level Security.

## 3. Run the app

Install Node.js (LTS), then in this folder:

```bash
npm install
npx expo start
```

- Press `w` to open the website.
- Scan the QR code with Expo Go to test on a phone.
- For an Android build, configure EAS Build: https://docs.expo.dev/build/introduction/

For web deployment, build with `npx expo export --platform web` and deploy the generated `dist` folder to a static hosting provider. Add the same public environment variables in the hosting dashboard.

## 4. Test messaging

1. Register two test accounts using different email addresses.
2. Confirm the emails if email confirmation is enabled in Supabase.
3. Sign in as the first account; the second account should appear in the people list.
4. Open the second account and send a message.
5. Sign in as the second account in another browser/device to reply.

## 5. Before public launch

- Add rate limiting and abuse prevention.
- Add block/report controls and a moderation process.
- Add account deletion and data export.
- Configure secure password recovery and email templates.
- Add push notifications using Expo Notifications and a trusted server-side sender.
- Add storage buckets and file validation for media.
- Review RLS policies and run security tests.
- Publish privacy policy and terms of service.
- Consider end-to-end encryption if the product requires it; Supabase transport/storage security alone is not end-to-end encryption.

## 6. Project structure

```text
app/
  _layout.tsx
  index.tsx
lib/
  supabase.ts
supabase/
  schema.sql
.env.example
app.json
package.json
```
