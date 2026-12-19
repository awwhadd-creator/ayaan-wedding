# Khilji Wedding Invitation (static site)

Plain HTML, CSS and JavaScript. No build step.

## Files
- index.html: page structure
- assets/css/style.css: colours, fonts, layout
- assets/js/main.js: ALL details (functions, venues, phones, RSVP WhatsApp, countdown) are in the CFG block at the top
- favicon.svg, robots.txt, _headers, netlify.toml, vercel.json: deploy helpers

## Deploy
1. Netlify: open app.netlify.com/drop and drag this folder in.
2. Vercel: run `vercel` inside this folder.
3. GitHub Pages / Cloudflare Pages: upload the files, publish from the root.
4. cPanel / Hostinger: upload everything into public_html.
Use HTTPS (all of these do) so music and maps work.

## Music
Soft ambient music is generated in the browser, so no audio file is needed. It starts when the guest taps the seal.
To use your own track, put it at assets/audio/music.mp3 and set musicSrc in main.js. Use only music you have the rights to.

## Add couple photo or Venue changes
Edit main.js. Lagn Jhelna and Bhaat venues are empty, add them in the events list (field v).

## Privacy
The page has noindex set so search engines skip it. Remove the robots meta tag and robots.txt to change that.

## Images
- assets/img/c-*.webp, orn-*.webp: blue flower corners and ornaments (taken from your invitation images)
- assets/img/couple.webp: couple cut-out (transparent background)
- assets/img/seal-blank.png: envelope wax seal (text "Khilji Family" is added in CSS, class .sn)
- assets/img/rsvp-seal.png: RSVP wax seal
Replace any of these files (same name) to change the picture.

## Envelope animation
The opening sequence is 6 seconds (seal glow, flaps open, golden light grows, hero appears). Timings are in the "cover" block of assets/css/style.css and the 6000 value in main.js.

## Motion
Scroll reveals (.rv), hero parallax layers and small parallax items are in the last block of assets/js/main.js. All motion is switched off automatically for visitors who enable "reduce motion".

## Display font
Headings use a Rangrez-style serif (Playfair Display as the stand-in). To use the real Rangrez: add the web font file to assets/fonts/ and uncomment the @font-face line in style.css (the stack already lists "Rangrez" first).

RSVP replies go to WhatsApp +91 877 046 3802 (change "whatsapp" at the top of assets/js/main.js).
