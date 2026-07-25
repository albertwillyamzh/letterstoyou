# Letters to You — Interactive Birthday Experience 🌌✨

A polished, production-ready interactive birthday web app titled **“Letters to You”**, crafted for **Viona Nathania** from **Albert Willyam**.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## 🌟 Key Features

1. **Intro Opt-In Scene**: Dark screen CTA unlocking background music and revealing the midnight sky.
2. **Hero Scene**: Cinematic text reveal, glowing typography, and subtle scroll indicators.
3. **Memories Photo Story**: Alternating responsive layout with parallax scroll animations and rich captions.
4. **Illuminated Timeline**: Vertical progress line with glowing nodes and milestone stories.
5. **Interactive Gallery & Lightbox**: Responsive photo grid, accessible modal lightbox, keyboard navigation (`←`, `→`, `Esc`), and focus traps.
6. **Stationery Birthday Letter Card**: Warm ambient lighting, letterpress card aesthetics, and gradual scroll-revealed paragraphs.
7. **Interactive Birthday Wish**: Interactive glowing star that triggers a shooting star across the canvas sky and tasteful particle celebration.
8. **Ending & Replay**: Smooth scroll reset to the top without reloading the page.
9. **Accessibility & Performance**: `prefers-reduced-motion` support, semantic HTML5, zero heavy 3D overhead, and clean audio fallback.

---

## 🚀 How to Run the Project

### Prerequisites
- Node.js 18.x or higher
- npm (or yarn / pnpm)

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in your browser
http://localhost:3000
```

---

## 📝 Customizing Content

All personalized text and metadata are stored in a single source of truth:

```
src/data/story.ts
```

In `src/data/story.ts`, you can easily replace:
- `recipientName`: Recipient's full name (e.g., "Viona Nathania")
- `senderName`: Sender's name (e.g., "Albert Willyam")
- `birthdayDate`: Birthday date string (e.g., "July 26")
- `intro`: Intro CTA headline and button label
- `hero`: Greeting line and supporting copy
- `memories`: 6 memory items (title, caption, date, location, image URL)
- `timeline`: 4 timeline milestones (chapter title, date, description)
- `gallery`: 8 photo gallery items
- `letter`: Heading, salutation, paragraphs, and sign-off
- `wish`: Wish button text and fulfilled message
- `ending`: Ending copy and replay button label

---

## 📸 Adding Your Own Photos

Place your image files in:

```
public/photos/
```

- Supported formats: `.jpg`, `.png`, `.webp`, `.svg`
- Update the `imageUrl` fields in `src/data/story.ts` (e.g., `/photos/my-photo-1.jpg`).

---

## 🎵 Adding Background Music

Place your MP3 audio file in:

```
public/music/ambient.mp3
```

- Update `storyData.music.audioUrl` in `src/data/story.ts` if using a different filename or external audio link.
- If audio is muted or restricted by browser policy, the app automatically falls back to an ambient Web Audio API synthesizer.

---

## 🚢 How to Deploy

### Option 1: Vercel (Recommended)
1. Push your code to a GitHub / GitLab repository.
2. Import the repository into [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js. Click **Deploy**.

### Option 2: Production Build Locally

```bash
# Create production bundle
npm run build

# Start production server
npm start
```

---

## 🛡️ License

Crafted with care. Free to use for personal birthday celebrations.
