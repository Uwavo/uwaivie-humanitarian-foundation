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
- **Interactive multi-currency donation modal:** switch between `₦` NGN and `$` USD, with preset amounts per currency and one-time or recurring gifts.

> **Note:** the donation flow is currently front-end only. No payment is processed. See the roadmap below.

## Project Structure

```
uwaivie-humanitarian-foundation/
├── index.html        # Single-page site markup
├── css/
│   └── styles.css    # Styles and brand color system
├── js/
│   └── main.js       # Interactions and donation modal logic
├── assets/
│   └── logo.png      # Foundation logo
└── README.md
```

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
