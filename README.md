# Discord Invite App

A web application that allows Discord users to claim unique invite codes after authentication. Users must have a specific role on a designated Discord server to access the codes.

## Features

- Discord OAuth2 authentication
- Role-based access control
- One invite code per Discord account
- Copy invite code to clipboard

## Tech Stack

- Next.js (App Router)
- TypeScript
- Drizzle ORM
- PostgreSQL (via Supabase)
- Tailwind CSS
- NextAuth.js for authentication

## Setup

### Prerequisites

- Node.js and npm
- Supabase account (or any PostgreSQL database)
- Discord application with OAuth2 credentials

### Environment Variables

Create a `.env.local` file in the root of the project with the following variables:

```
# Database
DATABASE_URL=your_supabase_postgres_connection_string

# Discord Auth
DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_CLIENT_SECRET=your_discord_client_secret

# Discord Server Config
DISCORD_SERVER_ID=your_discord_server_id
REQUIRED_ROLE_ID=your_required_role_id

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_key

# Custom
NEXT_PUBLIC_APP_NAME=Discord Invite App

# Poker Event
POKER_EVENT_LINK=https://www.pokernow.club/mtt/succinct-poker-15-aCmHvvxDjv
```

### Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Create the database table: Run the SQL in `scripts/create-tables.sql`
4. Seed invite codes: `node scripts/seed-invites.js [event_id] [number_of_codes]`
5. Start the development server: `npm run dev`

### Discord Application Setup

1. Create a new application at https://discord.com/developers/applications
2. Add OAuth2 redirect URL: `http://localhost:3000/api/auth/callback/discord`
3. Enable "Server Members Intent" in the Bot section
4. Copy Client ID and Client Secret to your `.env.local` file

## Usage

1. Visit the web application
2. Log in with Discord
3. If you have the required role, you'll see your unique invite code
4. Copy the invite code with the Copy button

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
