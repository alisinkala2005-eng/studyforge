# StudyForge — Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/studyforge&project-name=studyforge&repository-name=studyforge)

## One-Click Deploy

1. **Fork this repo** (or push your own copy to GitHub)
2. **Click the button above** — it opens Vercel with the repo pre-filled
3. **Click Deploy** — Vercel auto-detects Next.js and builds

Your app will be live at `https://studyforge-xxx.vercel.app`

---

## Manual Deploy (2 minutes)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "StudyForge deploy"
# Create repo at github.com/new → studyforge
git remote add origin https://github.com/YOUR_USERNAME/studyforge.git
git push -u origin main

# 2. Deploy on Vercel
# Go to vercel.com → Add New Project → Import your repo → Deploy
```

---

## What Works on Vercel

| Feature | Status |
|---------|--------|
| All pages (17 static + 8 dynamic) | ✅ |
| `/api/ai` BYOK proxy | ✅ (30s timeout) |
| IndexedDB (local data) | ✅ Client-side |
| File upload/parse (PDF, PPTX, DOCX) | ✅ Client-side |
| Live lecture (Web Speech API) | ✅ Browser API |
| Audio recap / explainer | ✅ Client-side |
| Share links (URL fragment) | ✅ No server needed |
| Export/import JSON | ✅ Client-side |
| PWA manifest + icons | ✅ |

---

## After Deploy

- **Custom domain**: Vercel Dashboard → Project → Settings → Domains
- **Analytics**: Enable in Vercel → Analytics tab
- **Environment variables**: None required (local-first by default)

---

## Local Development

```bash
npm install
npm run dev
# http://localhost:3000
```

---

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 3** + custom design tokens
- **Dexie.js** (IndexedDB wrapper)
- **pdfjs-dist** / **JSZip** (client-side parsing)
- **Web Speech API** (live lecture, audio)
- **Vitest** (unit tests)