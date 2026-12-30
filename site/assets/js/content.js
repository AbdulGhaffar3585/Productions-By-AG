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
  whatsapp: "",   // e.g. "+92 3xx xxxxxxx" — the WhatsApp row appears once this is filled in
  instagram: "https://www.instagram.com/productionsbyag/",
  linkedin: "https://www.linkedin.com/in/abdul-ghaffar-khan-799929252/",
  handle: "@productionsbyag",
  calendar: "",   // LINK · a booking page (Calendly / Google Calendar) for a 20-minute call
  profile: "",    // PDF  · a one-page company profile, e.g. "assets/media/profile.pdf"

  /* ---- hero ----
     `vimeo` plays muted behind the headline. A `src` mp4, if you add one, is used instead. */
  showreel: { vimeo: "1197639477", src: "", poster: "assets/media/showreel.jpg" },
  roles: ["Filmmaker", "Documentary filmmaker", "Cinematographer", "Photographer", "Editor"],
  disciplines: ["Brand films", "Founder stories", "Documentary", "Editorial"],

  /* ---- about, with your portrait ---- */
  portrait: "assets/media/abdul-ghaffar.jpg",
  about: [
    "I'm a filmmaker and photographer in Lahore. I take on a small number of projects at a time: brand films, founder stories and documentaries for people who care how their story is told.",
    "Fewer projects. More time on each. Better films.",
  ],
  proof: [
    { value: "2019", label: "Making films since the first commission" },
    { value: "50+",  label: "Short documentaries for Alkhidmat Foundation" },
    { value: "15",   label: "Brands and institutions worked alongside" },   // = the names in `partners` below
    { value: "2 days", label: "To reply to every enquiry" },
  ],

  /* ---- the archive (your films, as tapes on a shelf) ----
     cover: IMAGE 16:9          films: one or more { title, url } — Vimeo or YouTube links
     text:  2–3 sentences — what the client needed, how you made it, what it achieved
     result: ONE number that proves it worked, e.g. "1.2M views in 30 days" */
  work: [
    { slug: "alkhidmat", title: "Alkhidmat Foundation — Flood Relief", spine: "Alkhidmat", type: "Documentary", year: 2023, role: "Director · DP · Editor", tone: "ember",
      cover: "assets/media/alkhidmat.jpg",
      films: [
        { title: "The Deluge", length: "1:43", url: "https://vimeo.com/1197307917" },
        { title: "The Outlands", length: "1:42", url: "https://vimeo.com/1197642234" },
      ],
      text: "Alkhidmat needed flood-relief films that felt like people, not reports. I filmed families in temporary shelters in southern Punjab, and the volunteers rebuilding around them. The films ran across the foundation's fundraising channels, and the work grew into more than fifty short documentaries.",
      result: "" },
    { slug: "total-parco", title: "Total Parco — “Fueling Progress”", spine: "Total Parco", type: "Brand", year: 2024, role: "Senior Editor & Designer", tone: "amber",
      cover: "assets/media/total-parco.jpg", films: [],
      text: "“Fueling Progress”, a brand campaign about the people at the pump.", result: "" },
    { slug: "care-pharmacy", title: "Care Pharmacy", spine: "Care Pharmacy", type: "Brand", year: 2024, role: "Senior Editor & Designer", tone: "teal",
      cover: "assets/media/care-pharmacy.jpg", coverFit: "contain", coverBg: "#f5f4ee", films: [],
      text: "A brand film and social content for a healthcare brand, including its World Mental Health Day message.", result: "" },
    { slug: "tedx-gcu", title: "TEDx GCU", spine: "TEDx GCU", type: "Event", year: 2023, role: "Lead photographer / videographer", tone: "rose",
      cover: "assets/media/tedx.jpg", films: [],
      text: "Photo and video coverage of TEDxGCU Lahore, on stage and between talks.", result: "" },
    { slug: "uzair-siddiqui-podcast", title: "Uzair Siddiqui Podcast", spine: "Uzair Siddiqui", type: "Founder", year: 2024, role: "Editor & Designer", tone: "steel",
      cover: "", films: [],
      text: "Founder-led conversations, edited and designed for video and short-form.", result: "" },
    { slug: "scil-school", title: "Scil School", spine: "Scil School", type: "Education", year: 2024, role: "Senior Editor & Designer", tone: "moss",
      cover: "", films: [],
      text: "Brand and education content for the school.", result: "" },
  ],

  /* ---- the reels (vertical videos) ----
     vimeo: the number in the Vimeo link    or    src: a 9:16 mp4 in assets/media */
  reels: [
    { title: "Hollyland", tag: "Creator", text: "Creator partnership.",        vimeo: "1197647820", src: "", poster: "assets/media/hollyland.jpg" },
    { title: "Infinix",   tag: "Product", text: "Short-form product film.",    vimeo: "1197641621", src: "", poster: "assets/media/infinix.jpg" },
  ],

  /* ---- the journey so far (horizontal timeline) ---- */
  journey: [
    { year: "Start", label: "Where it started",     title: "Computer science",         text: "By my second semester at university, I was more interested in cameras than code.", note: "the systems thinking never left" },
    { year: "2019",  label: "First commission",     title: "The first paid frame",     text: "From there: photography, video editing and brand content, through agency teams at IM Corporation and Luminogics and on my own.", note: "camera over code" },
    { year: "2023",  label: "The documentary turn", title: "Alkhidmat Foundation",     text: "Director, DP and editor on 50+ short documentaries, from 2023 to the present. The same year, I led photo and video at TEDx GCU.", note: "staying with real people" },
    { year: "2024",  label: "Brand work",           title: "Total Parco, Care Pharmacy, Scil School", text: "The “Fueling Progress” campaign, a brand film, education content, and the Uzair Siddiqui Podcast.", note: "brands that care how it's told" },
    { year: "Now",   label: "Still learning",       title: "National College of Arts", text: "Studying filmmaking at NCA Lahore, formalising the practice I've built since 2019.", note: "back to school, on purpose", cta: true },
  ],

  /* ---- how I work ---- */
  principles: [
    { title: "Small projects, deeply done", text: "Each project gets my full attention." },
    { title: "One point of contact",        text: "You work directly with me, first call to delivery, no handoffs." },
    { title: "The work is the proposal",    text: "I'd rather show than pitch." },
  ],
  principlesPhoto: { src: "assets/media/lahore.jpg", alt: "Red sandstone mosque courtyard and minaret in Lahore, seen through a carved archway", caption: "Lahore · photograph by AG" },

  /* ---- client quotes ---- hidden until at least one is filled in.
     Ask a client for two sentences. A named person with a title is what makes it credible.
     { quote: "…", name: "Full name", title: "Job title, company" }, */
  quotes: [],

  /* ---- stills (the flip book) ---- hidden until there are at least three photos.
     { title: "On Stage", kind: "Event photography", caption: "One line about the photo", src: "assets/media/photo.jpg" }, */
  stills: [],

  /* ---- collaborations strip ---- */
  partners: ["Sony", "Nikon", "Sigma", "Insta360", "Hollyland", "TEDx GCU", "Alkhidmat Foundation", "Photographic Society of Pakistan", "Total Parco", "Care Pharmacy", "Scil School", "Mera Brand Pakistan", "PWS Inmol", "Umeed", "LIBF"],
};
