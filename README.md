# Uwaivie Foundation

> *"Humanity. Compassion. Hope."*

The official website of **Uwaivie Foundation**, a humanitarian and community development organisation committed to transforming lives, restoring hope and creating opportunities for vulnerable individuals and underserved communities. It is a static, dependency-free site built with plain HTML, CSS and JavaScript.

All content follows the official Uwaivie Foundation Profile. Do not add statistics, events or stories that cannot be verified.

## Overview & Key Features

- **Responsive design:** the layout adapts from mobile to desktop.
- **Brand-aligned color system:** crimson-orange (`#D9381E`), metallic gold (`#D49B27`) and obsidian (`#111111`), defined as CSS variables in `css/styles.css`.
- **Hero & Core Pillars:** the Foundation's logo and the three pillars: Humanity, Compassion and Hope.
- **Five Areas of Impact:**
  - Healthcare and Sickle Cell Support
  - Education for Every Child
  - Child Protection and Girls’ Empowerment
  - Women Empowerment and Skills Development
  - Orphanage and Humanitarian Support
- **About Us, Our Vision and Our Mission:** taken word for word from the profile.
- **Live Field Log ("Our Impact"):** filterable cards of verified outreach with "Load More Updates" and a "Read Field Note" pop-up, all driven by one data file (`js/updates.js`).
- **Partner With Us:** the profile's invitation to individuals, corporate organisations, government institutions, philanthropists and development partners.
- **Pledge modal:** choose `₦` NGN or `$` USD, an amount and one-time or monthly giving. No payment is taken; the donor is shown how to contact the Foundation to complete the gift.

## Project Structure

```
uwaivie-humanitarian-foundation/
├── index.html        # Single-page site markup
├── css/
│   └── styles.css    # Styles and brand color system
├── js/
│   ├── main.js       # Interactions, donation modal, Field Log rendering
│   └── updates.js    # Field Log data: edit this to post updates
├── assets/
│   ├── logo.png      # Foundation logo
│   └── updates/      # Outreach photos for the Field Log
└── README.md
```

## How to Post a New Field Update

1. **Add the photo:** save it in `assets/updates/` (e.g. `assets/updates/december-outreach.jpg`). Until a photo exists, the card shows a clean "Photo coming soon" placeholder.
2. **Add the entry:** open `js/updates.js`, copy the template from the comment at the top, paste it at the **top** of `FIELD_UPDATES` (newest first) and fill in `status`, `date`, `location`, `category`, `title`, `summary`, `image` and `metrics`. Give it a new unique `id`.
3. **Save and refresh:** the card appears in the Field Log. A new `category` name gets its own filter button automatically.

> Only post outreach that actually happened. Use one of the five Areas of Impact names (listed in `js/updates.js`) as the `category`.

## How to Run Locally

No build step or dependencies are needed. From the project directory, run:

```bash
python -m http.server 8080
```

Then open <http://localhost:8080> in your browser.

## Next Steps / Roadmap

- [ ] Replace the `[Insert Official Nigerian Address]`, `[Insert Official Email]` and `[Insert Official Phone / WhatsApp]` placeholders in `index.html` (footer and pledge modal)
- [ ] Add the December outreach photo as `assets/updates/december-outreach.jpg`
- [ ] Add volunteer registration
- [ ] Integrate live Paystack / Flutterwave payments in the pledge modal
