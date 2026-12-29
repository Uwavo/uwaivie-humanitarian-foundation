/* ==========================================================================
   UWAIVIE — LIVE FIELD LOG DATA
   --------------------------------------------------------------------------
   This is the ONLY file you edit to post a new field update. The "What We've
   Done" section on the website is built from the FIELD_UPDATES list below.

   IMPORTANT: the four entries below are SAMPLE placeholders so the layout has
   something to show. Replace them with real outreach before the site goes
   public — the figures and places are not real records.

   HOW TO ADD A NEW UPDATE
   1. Put the photo in  assets/updates/  (e.g. assets/updates/abuja-health-camp.jpg)
   2. Copy the template below, paste it at the TOP of the list (newest first),
      and fill it in. Keep the comma after the closing  }
   3. Save, refresh the page. Done. No HTML to touch.

   TEMPLATE (copy from the { to the },)
   {
     id: 5,                                   // unique number, never reuse one
     status: "COMPLETED",                     // "COMPLETED" or "ONGOING"
     date: "January 2027",
     location: "Abuja (FCT), Nigeria",
     category: "Medical Outreach",            // becomes a filter button automatically
     title: "What was done, as a headline",
     summary: "Two or three sentences on the real impact and who was helped.",
     story: "",                               // OPTIONAL longer write-up shown in
                                              // "Read Field Note"; leave "" to reuse summary
     image: "assets/updates/your-photo.jpg",  // missing file = clean placeholder shown
     metrics: "300 Free Checkups"             // short highlight pill
   },

   NOTES
   - Entries show in the order listed. The first 3 appear; "Load More Updates"
     reveals the rest.
   - Categories: reuse an existing category name exactly to group updates, or
     type a new one and a new filter button appears by itself.
   - Use straight quotes "like this" and keep each value on one line.
   ========================================================================== */

const FIELD_UPDATES = [
  {
    id: 4,
    status: "ONGOING",
    date: "December 2026",
    location: "Lagos State, Nigeria",
    category: "Food & Water Relief",
    title: "Harmattan Season Food & Clean Water Drive",
    summary: "Weekly distributions of rice, beans, cooking oil and sachet-free clean drinking water to low-income households. Volunteers register each family so support reaches the people who need it most.",
    story: "",
    image: "assets/updates/lagos-food-drive.jpg",
    metrics: "450+ Families Fed"
  },
  {
    id: 3,
    status: "COMPLETED",
    date: "November 2026",
    location: "Abuja (FCT), Nigeria",
    category: "Medical Outreach",
    title: "Free Community Health Camp",
    summary: "A one-day camp offering blood pressure, blood sugar and malaria screening, plus basic medicines and referrals for urgent cases. Nurses and volunteer doctors gave their time at no cost to residents.",
    story: "",
    image: "assets/updates/abuja-health-camp.jpg",
    metrics: "300 Free Checkups"
  },
  {
    id: 2,
    status: "COMPLETED",
    date: "October 2026",
    location: "Benin City, Edo State",
    category: "Youth Education",
    title: "Back-to-School Kits & Weekend Tutoring",
    summary: "School bags, exercise books and uniforms were given to children from struggling families, followed by free weekend tutoring in maths and English to help them start the term with confidence.",
    story: "",
    image: "assets/updates/benin-school-kits.jpg",
    metrics: "200 Pupils Equipped"
  },
  {
    id: 1,
    status: "COMPLETED",
    date: "September 2026",
    location: "Yenagoa, Bayelsa State",
    category: "Food & Water Relief",
    title: "Flood Relief Supplies for Displaced Families",
    summary: "Families displaced by rising flood waters received emergency food packs, water purification tablets, mats and blankets, delivered by boat to communities cut off from the main road.",
    story: "",
    image: "assets/updates/bayelsa-flood-relief.jpg",
    metrics: "120 Households Supported"
  }
];
