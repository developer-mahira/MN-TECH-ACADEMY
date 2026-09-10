# MN Tech Academy — React version

Same site as the HTML version, rebuilt as a proper React (Vite) project with
your logo wired in.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a `dist/` folder you can deploy to Netlify, Vercel, GitHub Pages,
or any static host.

## Structure

```
src/
  App.jsx              # assembles all sections
  index.css            # all site styling (same design as the HTML version)
  assets/              # your logo (full + cropped mark)
  hooks/
    useInView.js       # scroll-reveal animation hook
    useCountUp.js      # animated stat counter hook
  components/
    Header.jsx
    Hero.jsx
    Stats.jsx
    Curriculum.jsx
    WhyUs.jsx
    Founder.jsx
    Testimonials.jsx
    CTA.jsx
    Footer.jsx
    GlowCursor.jsx
```

Edit the text, tracks, or testimonials directly inside each component in
`src/components/` — no build tooling knowledge needed beyond editing plain
JSX and re-running `npm run dev`.
