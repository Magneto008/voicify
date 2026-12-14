# Voicify

An AI text-to-speech and voice generation studio built with Next.js 16, tRPC, Better Auth, Prisma, and Chatterbox TTS.

## Features

- **Text-to-Speech Studio** — Generate speech from text with configurable sampling parameters (`temperature`, `topP`, `topK`, `repetitionPenalty`).
- **Voice Library** — Browse system voices or manage organization-scoped custom voices.
- **Audio Playback & History** — Interactive waveform playback powered by WaveSurfer.js and persistent generation history.
- **Multi-Tenant Workspaces** — Authentication, organizations, and workspace switching via Better Auth.
- **Object Storage** — Stores voice samples and generated audio in S3-compatible storage (e.g., Cloudflare R2).
- **Type-Safe API** — End-to-end type safety with tRPC v11, Zod, TanStack React Query, and OpenAPI-typed Chatterbox client.

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript
- **Styling & UI**: Tailwind CSS 4, Radix UI, Base UI, Motion, Lucide React, WaveSurfer.js
- **API & Data**: tRPC v11, TanStack React Query, SuperJSON, Zod
- **Auth**: Better Auth (with Organization plugin)
- **Database**: PostgreSQL with Prisma ORM (`@prisma/adapter-pg`)
- **TTS & Storage**: Chatterbox TTS API, AWS SDK S3 (`@aws-sdk/client-s3`)

## Getting Started

### Prerequisites

- Node.js 20+ (or Docker)
- PostgreSQL database
- S3-compatible bucket (e.g., Cloudflare R2)
- Chatterbox TTS API instance & key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Magneto008/voicify.git
   cd voicify
   ```

2. Install dependencies (automatically runs `prisma generate`):
   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:
   ```env
   DATABASE_URL=postgresql://...
   APP_URL=http://localhost:3000

   # S3 / Cloudflare R2 Storage
   SB_ENDPOINT=https://...
   SB_ACCESS_KEY_ID=...
   SB_SECRET_ACCESS_KEY=...
   SB_BUCKET_NAME=...

   # Chatterbox TTS API
   CHATTERBOX_API_URL=https://...
   CHATTERBOX_API_KEY=...
   ```

4. Run database migrations and optionally seed system voices:
   ```bash
   npx prisma migrate deploy
   npx tsx scripts/seed-system-voices.ts
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker

A `Dockerfile` (`node:24-alpine`) is included for containerized builds:

```bash
docker build -t voicify .
docker run -p 3000:3000 --env-file .env voicify
```

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
npm run sync-api  # Sync Chatterbox OpenAPI TypeScript types
```
