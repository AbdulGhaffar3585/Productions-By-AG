/* ==========================================================================
   Productions by AG — everything you will edit lives in this one file.

   HOW TO ADD YOUR WORK
   1. Put the file in  site/assets/media/   (any name you like)
   2. Type its path between the quotes, e.g.  cover: "assets/media/my-film.jpg"
   3. Commit and push. Vercel publishes it.

   Anything left as "" is simply hidden from visitors, and whole sections
   (client quotes, photo book) stay hidden until they have real content.
   ========================================================================== */

window.CONTENT = {
  name: "Productions by AG",
  person: "AG",
  year: 2026,
  city: "Lahore",

  /* ---- contact ---- */
  email: "abdulghaffar3585@gmail.com",
  phone: "0314 0060310",          // shown on the site
  phoneIntl: "+923140060310",     // what a tap dials, so it also works from abroad
  whatsapp: "+923140060310",      // the "Chat on WhatsApp" button; leave "" to hide it
  instagram: "https://www.instagram.com/abdulghaffarpov/",
  linkedin: "https://www.linkedin.com/in/abdul-ghaffar-khan-799929252/",
  handle: "@abdulghaffarpov",
  calendar: "",   // LINK · a booking page (Calendly / Google Calendar) for a 20-minute call
  profile: "",    // PDF  · a one-page company profile, e.g. "assets/media/profile.pdf"

  /* ---- hero ----
     `vimeo` plays muted behind the headline. A `src` mp4, if you add one, is used instead. */
  showreel: { vimeo: "1197639477", src: "", poster: "assets/media/showreel.jpg" },
  roles: ["Filmmaker", "Documentary filmmaker", "Cinematographer", "Photographer", "Editor"],
  disciplines: ["Brand films", "Founder stories", "Documentary", "Editorial"],

  /* ---- about, with your portrait ---- */
  portrait: "assets/media/ag-portrait.jpg",
  about: [
    "I'm a filmmaker and photographer in Lahore. I take on a small number of projects at a time: brand films, founder stories and documentaries for people who care how their story is told.",
    "Fewer projects. More time on each. Better films.",
  ],
  proof: [
    { value: "2019", label: "Making films since the first commission" },
    { value: "50+",  label: "Short documentaries for Alkhidmat Foundation" },
    { value: "15",   label: "Brands and institutions worked alongside" },   // = the names in `partners` + `partnersMore` below
    { value: "2 days", label: "To reply to every enquiry" },
  ],

  /* ---- the archive (your films, as tapes on a shelf) ----
     cover: IMAGE 16:9          films: one or more { title, url } — Vimeo or YouTube links
     text:  2–3 sentences — what the client needed, how you made it, what it achieved
     result: ONE number that proves it worked, e.g. "1.2M views in 30 days"
     hidden: true keeps a project off the site until there is something to watch */
  work: [
    { slug: "alkhidmat", title: "Alkhidmat Foundation", spine: "Alkhidmat", type: "Documentary", year: "Since 2023", role: "Director · DP · Editor", tone: "ember",
      cover: "assets/media/alkhidmat-film.jpg",
      films: [
        { title: "Alkhidmat film", length: "1:17", url: "https://vimeo.com/1197312417" },   // put the film's real title here
        { title: "The Outlands", length: "1:42", url: "https://vimeo.com/1197642234" },
      ],
      text: "Films that feel like people, not reports. One follows boys who spend their days working on the streets of Lahore, and ends in a classroom. The Outlands listens to families in Jalalpur Pirwala after the floods. The work has grown into more than fifty short documentaries.",
      result: "" },
    { slug: "tedx-gcu", title: "TEDx GCU Lahore", spine: "TEDx GCU", type: "Event", year: 2023, role: "Lead photographer / videographer", tone: "rose",
      cover: "assets/media/tedx-film.jpg",
      films: [{ title: "Event film", length: "1:24", url: "https://vimeo.com/1258760126" }],
      text: "Photo and video coverage of TEDxGCULahore: the talks, the audience and the moments between them.", result: "" },
    { slug: "mera-brand-pakistan-expo", title: "Mera Brand Pakistan Expo 2026", spine: "Mera Brand Pakistan", type: "Event", year: 2026, role: "", tone: "moss",
      cover: "assets/media/expo.jpg",
      films: [{ title: "Event film", length: "3:51", url: "https://vimeo.com/1258762901" }],
      text: "The expo's Lahore edition, from the crowds on the red carpet to the people behind the stalls.", result: "" },
    { slug: "alone-together", title: "Alone Together", spine: "Alone Together", type: "Short film", year: "", role: "", tone: "teal",
      cover: "assets/media/alone-together.jpg",
      films: [{ title: "Watch the film", length: "0:42", url: "https://vimeo.com/1258763386" }],
      text: "A young man on a courtyard swing, and the crowd that blurs past him.", result: "" },
    { hidden: true, slug: "total-parco", title: "Total Parco — “Fueling Progress”", spine: "Total Parco", type: "Brand", year: 2024, role: "Senior Editor & Designer", tone: "amber",
      cover: "assets/media/total-parco.jpg", films: [],
      text: "“Fueling Progress”, a brand campaign about the people at the pump.", result: "" },
    { hidden: true, slug: "care-pharmacy", title: "Care Pharmacy", spine: "Care Pharmacy", type: "Brand", year: 2024, role: "Senior Editor & Designer", tone: "teal",
      cover: "assets/media/care-pharmacy.jpg", coverFit: "contain", coverBg: "#f5f4ee", films: [],
      text: "A brand film and social content for a healthcare brand, including its World Mental Health Day message.", result: "" },
    { hidden: true, slug: "uzair-siddiqui-podcast", title: "Uzair Siddiqui Podcast", spine: "Uzair Siddiqui", type: "Founder", year: 2024, role: "Editor & Designer", tone: "steel",
      cover: "", films: [],
      text: "Founder-led conversations, edited and designed for video and short-form.", result: "" },
    { hidden: true, slug: "scil-school", title: "Scil School", spine: "Scil School", type: "Education", year: 2024, role: "Senior Editor & Designer", tone: "moss",
      cover: "", films: [],
      text: "Brand and education content for the school.", result: "" },
  ],

  /* ---- the reels (vertical videos) ----
     vimeo: the number in the Vimeo link    or    src: a 9:16 mp4 in assets/media
     previewFrom: the second where the silent preview starts, so it opens on a bright shot
     Three or four look best: with three or more, the row fills the whole width. */
  reels: [
    { title: "Insta360",  tag: "Product", text: "Product film for the X4.",  vimeo: "1258761447", previewFrom: 5,  src: "", poster: "assets/media/insta360-cover.jpg" },
    { title: "Hollyland", tag: "Creator", text: "Creator partnership.",      vimeo: "1197647820", previewFrom: 16, src: "", poster: "assets/media/hollyland-cover.jpg" },
    { title: "Infinix",   tag: "Product", text: "Short-form product film.",  vimeo: "1197641621", previewFrom: 17, src: "", poster: "assets/media/infinix-cover.jpg" },
  ],

  /* ---- services: what someone can hire you for ---- */
  services: [
    { title: "Brand films & founder stories",    text: "Flagship brand films and founder-led storytelling.", facts: ["3–7 min", "1–3 shoot days", "3–5 week delivery"] },
    { title: "Documentary & cause storytelling", text: "Field documentaries for NGOs and causes.",           facts: ["Field shoots", "2–5 days", "4–6 week delivery"] },
    { title: "Social content production",        text: "Ongoing content for brands.",                        facts: ["Monthly retainer", "3-month minimum", "8–15 pieces a month"] },
    { title: "Event & editorial photography",    text: "Event coverage and editorial stills.",               facts: ["Same-day social edits", "Full gallery in 7 working days"] },
  ],

  /* ---- the journey so far, in one line each (shown in About) ---- */
  timeline: [
    { year: "2019", text: "First commission, after starting out in computer science." },
    { year: "2023", text: "Alkhidmat Foundation: director, DP and editor on 50+ short documentaries since." },
    { year: "2024", text: "Brand work for Total Parco and Care Pharmacy." },
    { year: "Now",  text: "Studying filmmaking at the National College of Arts, Lahore." },
  ],

  /* ---- how I work ---- */
  principles: [
    { title: "Small projects, deeply done", text: "Each project gets my full attention." },
    { title: "One point of contact",        text: "You work directly with me, first call to delivery, no handoffs." },
    { title: "The work is the proposal",    text: "I'd rather show than pitch." },
  ],

  /* ---- client quotes ---- hidden until at least one is filled in.
     Ask a client for two sentences. A named person with a title is what makes it credible.
     { quote: "…", name: "Full name", title: "Job title, company" }, */
  quotes: [],

  /* ---- stills (the flip book) ---- hidden until there are at least three photos.
     { title: "On Stage", kind: "Event photography", caption: "One line about the photo", src: "assets/media/photo.jpg" }, */
  stills: [
    { title: "Through the Arch", kind: "Street", caption: "", src: "assets/media/book-01.jpg" },
    { title: "The Skylight", kind: "Architecture", caption: "", src: "assets/media/book-02.jpg" },
    { title: "Sparks", kind: "Long exposure", caption: "", src: "assets/media/book-03.jpg" },
    { title: "The Altar", kind: "Interior", caption: "", src: "assets/media/book-04.jpg" },
    { title: "The Doorway", kind: "Street", caption: "", src: "assets/media/book-05.jpg" },
    { title: "Tile and Sky", kind: "Architecture", caption: "", src: "assets/media/book-06.jpg" },
    { title: "The Courtyard", kind: "Architecture", caption: "", src: "assets/media/book-07.jpg" },
    { title: "The Plate Wall", kind: "Portrait", caption: "", src: "assets/media/book-08.jpg" },
    { title: "Dust Run", kind: "Automotive", caption: "", src: "assets/media/book-09.jpg" },
    { title: "On Set", kind: "Behind the scenes", caption: "", src: "assets/media/book-10.jpg" },
    { title: "Stillness", kind: "Film stills", caption: "", src: "assets/media/book-11.jpg" },
    { title: "The Perfect Crime", kind: "Film stills", caption: "", src: "assets/media/book-12.jpg" },
  ],

  /* ---- names under the headline (keep it to the strongest seven or so), then the rest in About ---- */
  partners: ["Sony", "Nikon", "Sigma", "Insta360", "Hollyland", "TEDx GCU", "Alkhidmat Foundation"],
  partnersMore: ["Photographic Society of Pakistan", "Total Parco", "Care Pharmacy", "Scil School", "Mera Brand Pakistan", "PWS Inmol", "Umeed", "LIBF"],
};
