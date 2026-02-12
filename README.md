# Next.js App

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser. You can start editing the page by modifying `src/app/page.tsx`; the page auto-updates as you edit.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to optimize and load [Geist](https://vercel.com/font).

## Scripts

- `npm run dev` – start development server
- `npm run build` – build for production
- `npm run start` – start production server
- `npm run lint` – run ESLint

## Troubleshooting (Windows)

If the dev server stops or the browser can’t connect when you open it, try:

1. **Use the correct URL** – Open **http://localhost:3000** (not `https://`).
2. **Server exits when browser opens** – The dev script uses Webpack instead of Turbopack to avoid crashes on first request. If you want to try Turbopack again, run `npm run dev:turbo`.
3. **Antivirus** – Windows Defender can block the connection. Add this project folder to exclusions: **Windows Security → Virus & threat protection → Manage settings → Add or remove exclusions → Add an exclusion → Folder** → select your project folder.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Deploy on Vercel](https://vercel.com/new)
