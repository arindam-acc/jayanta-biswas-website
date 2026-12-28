# Jayanta Biswas — Health & Fitness Coach (demo website)

A bilingual (Bengali first, English toggle) one-page demo for Jayanta Biswas, Health & Fitness Coach, Khagragarh More, Bardhaman. Plain HTML/CSS/JS, no build step, hosted on GitHub Pages.

Live: https://arindam-acc.github.io/jayanta-biswas-website/

## Run locally
```
python -m http.server 5174
```
then open http://localhost:5174

## Where things are
- `index.html` – page structure and all Bengali text (default language)
- `js/i18n.js` – English for every `data-i18n` key, plus script strings in both languages
- `js/data.js` – services, steps, programmes, videos, gallery, centres, form options
- `js/main.js` – language switch, BMI calculator, video filter, lightbox, WhatsApp booking form
- `css/style.css` – design (fresh green + lime from his cover, orange accent; Barlow Condensed / Baloo Da 2 / Hind Siliguri)
- `assets/img` – photos and reel thumbnails saved from his public Facebook profile

## To confirm with the client (placeholders in the demo)
- [ ] WhatsApp number (assumed same as phone 98517 28648)
- [ ] Centre name "Fitness Logic Health Centre" for the Bardhaman centre, and exact address
- [ ] Whether the Raniganj health centre is his, its address and timings
- [ ] Opening hours (currently "call for timings")
- [ ] Programme names and lengths (21-day / 90-day / monthly are placeholders), fees
- [ ] "Free first body check" offer
- [ ] Photo captions in the gallery and video titles (written from thumbnails)
- [ ] Better portrait photo (profile picture is only 200 px), logo if any
- [ ] Email, Instagram/YouTube links
- [ ] Real written testimonials with client consent (none invented on the site)

## Kept off on purpose
- No Herbalife logo, brand or product names (company rules for associates' websites)
- No medical claims, no "guaranteed kg" results, no income claims in the coach section
