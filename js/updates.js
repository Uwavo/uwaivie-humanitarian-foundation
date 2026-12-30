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
     id: 6,                                   // unique number, never reuse one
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
    summary: "Extended love and practical assistance to orphanages through the distribution of food items and cash gifts, bringing relief, encouragement, and smiles to children in need.",
    story: "",
    image: "assets/updates/december-outreach.jpg",
    metrics: "Food Items & Cash Gifts"
  },
  {
    id: 2,
    status: "ONGOING",
    date: "Ongoing Initiative",
    location: "Nigeria",
    category: "Education for Every Child",
    title: "Back-to-School & Educational Supplies Support",
    summary: "Supporting disadvantaged children with school bags, writing materials, educational supplies, and assistance with school fees while advocating for the return of out-of-school children to the classroom.",
    story: "",
    image: "assets/updates/education-support.jpg",
    metrics: "School Supplies & Fees Support"
  },
  {
    id: 3,
    status: "ONGOING",
    date: "Ongoing Initiative",
    location: "Nigeria",
    category: "Healthcare and Sickle Cell Support",
    title: "Sickle Cell Care & Children's Health Support",
    summary: "Reaching out to children living with sickle cell disease, offering practical assistance and dedicated support to improve their well-being and quality of life.",
    story: "",
    image: "assets/updates/sickle-cell-support.jpg",
    metrics: "Sickle Cell Assistance"
  },
  {
    id: 4,
    status: "ONGOING",
    date: "Ongoing Initiative",
    location: "Nigeria",
    category: "Child Protection and Girls' Empowerment",
    title: "Girls' Empowerment & Child Protection Intervention",
    summary: "Supporting vulnerable girls and children affected by abuse through empowerment initiatives, training, and interventions that promote safety, dignity, confidence, and a better future.",
    story: "",
    image: "assets/updates/girls-empowerment.jpg",
    metrics: "Safety, Training & Dignity"
  },
  {
    id: 5,
    status: "ONGOING",
    date: "Ongoing Initiative",
    location: "Nigeria",
    category: "Women Empowerment and Skills Development",
    title: "Women's Skills Development & Financial Independence",
    summary: "Providing opportunities for women to acquire valuable skills, participate in empowerment programmes, and develop the capacity to become financially independent and contribute meaningfully to society.",
    story: "",
    image: "assets/updates/women-empowerment.jpg",
    metrics: "Skills & Economic Empowerment"
  }
];
