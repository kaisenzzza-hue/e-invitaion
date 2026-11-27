# 💌 Luxury E-Invitation (Digital Wedding / Special Event)

An interactive, mobile-optimized digital invitation website built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, featuring an interactive 193-frame scroll unrolling animation, live countdown, background music player, event schedule, Google Maps directions, gift registry (ABA / ACLEDA QR), and real-time RSVP guestbook.

---

## 🚀 Quick Start

### 1. Start Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 2. Test Personalized Guest Links
You can test personalized guest invitations by adding `?to=Guest+Name` to the URL:
- `http://localhost:5173/?to=Sophea+and+Family`
- `http://localhost:5173/?to=Lok+Oknha+Heng`

The envelope greeting and hero banner will automatically personalize for that guest!

---

## 🎨 How to Customize Your Event

All event information, couple names, schedule, venue, music, and bank accounts are centralized in:
👉 [`src/data/invitationData.ts`](file:///Users/vanra/Desktop/e-invitaion/src/data/invitationData.ts)

### Customize Couple & Parents:
```typescript
couple: {
  groom: {
    name: "Sophea Chan",
    khmerName: "ចាន់ សុភា",
    parents: "Mr. Sok Chan & Mrs. Bopha Kol",
  },
  bride: {
    name: "Kalyan Meas",
    khmerName: "មាស កល្យាណ",
    parents: "Mr. Rithy Meas & Mrs. Chenda Sam",
  },
}
```

### Customize Event Date & Venue:
```typescript
event: {
  title: "The Wedding Celebration",
  date: "Sunday, December 20, 2026",
  targetDate: new Date("2026-12-20T17:00:00+07:00"), // Live countdown target
  venue: {
    name: "The Premier Center Sen Sok (Hall D)",
    address: "Street 1003, Bayab Village, Phnom Penh, Cambodia",
    googleMapsUrl: "https://maps.google.com/?q=The+Premier+Center+Sen+Sok",
  },
}
```

### Customize Background Music:
Replace the audio URL in `src/data/invitationData.ts` with any MP3 link or place your audio file inside `public/music.mp3` and set `url: "/music.mp3"`.

### Customize Bank QR Codes / Gift Registry:
Update `banking` in `src/data/invitationData.ts` with your ABA KHQR or ACLEDA QR image URL or local image in `public/`.

---

## 📜 193-Frame Scroll Animation (`moulpali-scroll-193-frames-60fps`)

- The sequence of 193 frames is linked via `public/frames/scroll-XXX.png`.
- As the user scrolls down, the royal scroll smoothly unrolls at 60fps on an HTML5 Canvas.
- Users can also tap **"Auto Unroll"** to play the unroll sequence automatically like a video.
- **Tip for Production Optimization**:
  Converting the 193 PNGs (approx. 240MB) to WebP format can reduce total size to under ~15MB for lightning-fast loading over mobile cellular networks:
  ```bash
  # Convert frames to WebP with cwebp or ffmpeg
  for f in moulpali-scroll-193-frames-60fps/*.png; do
    ffmpeg -i "$f" -c:v libwebp -quality 80 "public/frames/$(basename "$f" .png).webp"
  done
  ```

---

## 📊 Connecting RSVP to Google Sheets

In [`src/services/rsvpService.ts`](file:///Users/vanra/Desktop/e-invitaion/src/services/rsvpService.ts), replace `GOOGLE_SHEET_WEBHOOK_URL` with your Google Apps Script Web App URL:
```typescript
const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
```
Every time a guest confirms attendance, it will instantly add a new row in your Google Sheet with:
- Guest Name
- Attending (Yes / No)
- Number of Attendees
- Phone Number
- Blessings / Wishes message
- Timestamp

---

## 🚢 Deploying to GitHub Pages (Automated CI/CD)

This repository includes a ready-to-deploy **GitHub Actions workflow** (`.github/workflows/deploy.yml`) that automatically builds and deploys your invitation whenever changes are pushed to `main`.

### One-Time Setup in GitHub:
1. Go to your repository on GitHub: `https://github.com/kaisenzzza-hue/e-invitaion`
2. Click **Settings** (top right tab)
3. In the left sidebar, click **Pages**
4. Under **Build and deployment** -> **Source**, select **GitHub Actions**
5. Push your commits to `main`:
   ```bash
   git add .
   git commit -m "Configure GitHub Pages deployment"
   git push origin main
   ```
6. The action will run automatically and deploy your site to:
   👉 **https://kaisenzzza-hue.github.io/e-invitaion/**

### Alternative Hosting Options:
- **Vercel**: Run `npx vercel` or connect repository (automatic)
- **Netlify**: Connect your GitHub repository or drag-and-drop `dist/`
- **Cloudflare Pages**: Connect repo, set build command to `npm run build` and output directory to `dist`
