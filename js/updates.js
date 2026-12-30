/* ==========================================================================
   Uwaivie Foundation — LIVE FIELD LOG DATA
   --------------------------------------------------------------------------
   This is the ONLY file you edit to post a new field update. The "What We've
   Done" section on the website is built from the FIELD_UPDATES list below.

   Only add outreach that has actually happened, with figures you can verify.

   HOW TO ADD A NEW UPDATE
   1. Put the photo in  assets/updates/  (e.g. assets/updates/school-supplies.jpg)
   2. Copy the template below, paste it at the TOP of the list (newest first),
      and fill it in. Keep the comma after the closing  }
   3. Save, refresh the page. Done. No HTML to touch.

   TEMPLATE (copy from the { to the },)
   {
     id: 2,                                   // unique number, never reuse one
     status: "COMPLETED",                     // "COMPLETED" or "ONGOING"
     date: "Month Year",
     location: "Town / State, Nigeria",
     category: "Education for Every Child",   // becomes a filter button automatically
     title: "What was done, as a headline",
     summary: "Two or three sentences on what was done and who was helped.",
     story: "",                               // OPTIONAL longer write-up shown in
                                              // "Read Field Note"; leave "" to reuse summary
     image: "assets/updates/your-photo.jpg",  // missing file = clean placeholder shown
     metrics: "Short highlight"               // short highlight pill
   },

   CATEGORIES (the Foundation's five Areas of Impact — use the exact name)
   - "Healthcare and Sickle Cell Support"
   - "Education for Every Child"
   - "Child Protection and Girls' Empowerment"
   - "Women Empowerment and Skills Development"
   - "Orphanage and Humanitarian Support"

   NOTES
   - Entries show in the order listed. The first 3 appear; "Load More Updates"
     reveals the rest.
   - Use straight quotes "like this" and keep each value on one line.
   ========================================================================== */

const FIELD_UPDATES = [
  {
    id: 1,
    status: "COMPLETED",
    date: "December Outreach",
    location: "Nigeria",
    category: "Orphanage and Humanitarian Support",
    title: "December Orphanage Outreach",
    summary: "Our December outreach included the distribution of food items and cash gifts to orphanages, bringing relief, encouragement and smiles to children in need.",
    story: "",
    image: "assets/updates/december-outreach.jpg",
    metrics: "Food Items & Cash Gifts"
  }
];
