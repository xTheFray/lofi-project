# Lofi Project

A cinematic Next.js landing page for a faith-based lofi brand, built around the local media already present in this repository.

## Stack

- Next.js App Router
- React
- Tailwind CSS v4
- Local audio, image, logo, and video assets served from `public/media`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000`

## Asset usage

- Hero logo: `Logo/Lofi Logo Transparent.png`
- Hero background video: `Videos/James 1.2.mp4`
- Gallery artwork:
  - `Images/xfray_young_Black_man_lofi_producer_in_quiet_studio_at_night_...png`
  - `Images/xfray_lofi_music_producer_in_modern_studio_young_Black_man_with_...png`
  - `Images/xfray_young_Black_man_lofi_music_producer_in_warm_studio_...png`
- Music cover art:
  - `Videos/James 1/James 1-Cover.jpg`
  - `Videos/James 2/James 2-Cover.jpg`
  - `Videos/James 2.1/James 2.1-Cover.jpg`
  - `Videos/James 1.2 TT/James 1.2 TT-Cover.jpg`
- Audio tracks:
  - `Music/James 1 - 1.mp3`
  - `Music/James 1 - 2.mp3`
  - `Music/James 2 - 3.mp3`
  - `Music/James 2 - 4.mp3`

The site copies selected source assets into `public/media` so the originals remain untouched.

## Project structure

- `app/`: App Router layout, page, and global styles
- `components/`: Reusable homepage sections
- `data/site-content.ts`: Asset mapping and editable content source
- `public/media/`: Web-ready copies of the selected assets

## Notes

- Replace placeholder social links in `data/site-content.ts` when final URLs are ready.
- Scripture spotlight verses are already structured to support easy future rotation.
