# UWAIVIE Humanitarian Foundation

> *"Humanity. Compassion. Hope."*

The official website of the **UWAIVIE Humanitarian Foundation**, a humanitarian foundation operating in Nigeria. It is a static, dependency-free site built with plain HTML, CSS and JavaScript.

## Overview & Key Features

- **Responsive design:** the layout adapts from mobile to desktop.
- **Brand-aligned color system:** crimson-orange (`#D9381E`), metallic gold (`#D49B27`) and obsidian (`#111111`), defined as CSS variables in `css/styles.css`.
- **Layered hero & impact stats:** a hero section with headline stats (lives reached, states covered and more).
- **Nigerian humanitarian focus areas:**
  - Emergency Food & Clean Water Relief
  - Community Healthcare & Medical Outreach
  - Child Education & Youth Empowerment
  - Shelter, Widows & Vulnerable Family Support
- **Featured campaign progress tracker:** "Hope For Every Home", with a progress bar and amounts raised in NGN and USD.
- **Upcoming events & field updates:** outreach events and the latest news from the field.
- **Live Field Log ("Our Impact"):** filterable cards of past and ongoing outreach with "Load More Updates" and a "Read Field Note" pop-up, all driven by one data file (`js/updates.js`).
- **Interactive multi-currency donation modal:** switch between `₦` NGN and `$` USD, with preset amounts per currency and one-time or recurring gifts.

> **Note:** the donation flow is currently front-end only. No payment is processed. See the roadmap below.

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

1. **Add the photo:** save it in `assets/updates/` (e.g. `assets/updates/abuja-health-camp.jpg`). Until a photo exists, the card shows a clean "Photo coming soon" placeholder.
2. **Add the entry:** open `js/updates.js`, copy the template from the comment at the top, paste it at the **top** of `FIELD_UPDATES` (newest first) and fill in `status`, `date`, `location`, `category`, `title`, `summary`, `image` and `metrics`. Give it a new unique `id`.
3. **Save and refresh:** the card appears in the Field Log. A new `category` name gets its own filter button automatically.

> The four entries that ship in `js/updates.js` are sample placeholders. Replace them with real outreach before launch.

## How to Run Locally

No build step or dependencies are needed. From the project directory, run:

```bash
python -m http.server 8080
```

Then open <http://localhost:8080> in your browser.

## Next Steps / Roadmap

- [ ] Add official Nigerian office contact info (address, phone, email)
- [ ] Replace placeholder content with real outreach photos and media
- [ ] Add volunteer registration
- [ ] Integrate live Paystack / Flutterwave payments in the donation modal
