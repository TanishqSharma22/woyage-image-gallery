# Woyage AI - Image Gallery (Next.js + Tailwind)

This is a minimal Next.js (App Router) project for the **Woyage AI Frontend Engineer exercise**.
It fetches images from the Picsum API and provides a responsive gallery with a modal slider.

## Features
- Next.js (App Router)
- Tailwind CSS
- Fetch images from Picsum
- Responsive grid gallery
- Modal slider with keyboard navigation

## Setup (locally)
1. Extract the zip and `cd` into the project folder.
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:3000`

## Files of interest
- `app/page.jsx` — main page
- `components/Gallery.jsx` — gallery component (fetch + grid)
- `components/ImageModal.jsx` — modal slider
- `utils/fetchImages.js` — API helper

### Notes
- This archive does **not** run `npm install` here. Install dependencies locally before running.
