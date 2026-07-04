/* ============================================================================
   config.js  —  THE ONLY FILE YOU NEED TO EDIT

   Everything on the website is controlled from here: colours, fonts, links,
   and every piece of text. Change a value, save, refresh the page. That's it.
   You never need to open the CSS or the HTML.

   Tips:
   - Text in "quotes" is what shows on the page. Edit freely.
   - A line beginning with // is a comment/instruction and does not appear.
   - Keep the commas and brackets where they are.
   ============================================================================ */

window.SITE_CONFIG = {

  /* ── 1. COLOURS ──────────────────────────────────────────────────────────
     The site is black-and-white by default. To add a touch of colour, change
     "accent" (used only for the active page marker and link underlines).
     Colours are hex codes — pick any at https://coolors.co if you like.        */
  theme: {
    background: "#FCFCFA",   // page background (near-white)
    text:       "#151515",   // main text (near-black)
    muted:      "#6E6E6A",   // secondary text: dates, labels, captions (grey)
    border:     "#E6E6E1",   // the thin hairline rules
    accent:     "#151515",   // change this to add ONE pop of colour, e.g. "#1D4ED8"
  },

  /* ── 2. FONTS ────────────────────────────────────────────────────────────
     "heading" + "body" is the serif for prose; "mono" is for dates/labels.
     To switch fonts:
       (a) pick fonts at https://fonts.google.com
       (b) paste the generated link into "googleFontsHref" below
       (c) put the family names into heading / body / mono
     A few ready-made presets are in the comment underneath — uncomment one.   */
  fonts: {
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;1,400&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,400&display=swap",
    heading: "'Newsreader', Georgia, 'Times New Roman', serif",
    body:    "'Newsreader', Georgia, 'Times New Roman', serif",
    mono:    "'IBM Plex Mono', 'SF Mono', Menlo, monospace",
  },
  /*  PRESET B — clean & modern (sans + mono):
        googleFontsHref: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=IBM+Plex+Mono:wght@400;500&display=swap",
        heading: "'Inter', system-ui, sans-serif",
        body:    "'Inter', system-ui, sans-serif",
        mono:    "'IBM Plex Mono', monospace",

      PRESET C — engineer / terminal (everything mono):
        googleFontsHref: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;1,400&display=swap",
        heading: "'JetBrains Mono', monospace",
        body:    "'JetBrains Mono', monospace",
        mono:    "'JetBrains Mono', monospace",                                  */

  /* ── 3. IDENTITY (the top of the home page) ─────────────────────────────── */
  name:     "Sri Saravanan R",
  tagline:  "Machine Learning Researcher",
  // the small line of technical metadata under your name (add/remove freely):
  heroMeta: ["Deep Learning Theory", "Agents"],

  /* ── 4. NAVIGATION (the links at the very top) ───────────────────────────
     "projects" and "blog" pages already exist as placeholders. Leave them.    */
  nav: [
    { label: "home",     href: "index.html"    },
    { label: "projects", href: "projects.html" },
    { label: "blog",     href: "blog.html"     },
  ],

  /* ── 5. SOCIAL / PROFILE LINKS (the row under your intro) ────────────────
     Replace the placeholder URLs with your own. Remove any line you don't
     want by deleting the whole { ... }, line.                                 */
  socials: [
    { label: "research profile", href: "https://openreview.net/profile?id=%7ESri_Saravanan_R1" },
    { label: "github",           href: "https://github.com/rsrisaravanan" },
    { label: "linkedin",         href: "https://www.linkedin.com/in/sri-saravanan-11085512b/" },
    { label: "email",            href: "mailto:cs23s011@cse.iitm.ac.in" },
  ],

  /* ── 6. ABOUT ────────────────────────────────────────────────────────────
     Each string in the list is one paragraph.                                 */
  about: {
    label: "About",
    paragraphs: [
      "I'm an M.S. (by Research) student in Computer Science at IIT Madras, specialising in AI. I work on the theory of feature learning in neural networks with Dr. Harish G. Ramaswamy.",
      "My work asks how networks build their internal representations — and uses that lens to make sense of what happens when we prune, distil, and fine-tune them. Alongside the theory, I like implementing models from first principles, so I understand them end to end.",
      "Before research, I spent two years as a technical consultant at Oracle, building features for banking systems and leading a small team. I hold a B.E. in Mechanical Engineering from Coimbatore Institute of Technology.",
    ],
  },

  /* ── 7. RESEARCH ─────────────────────────────────────────────────────────
     Add another research entry by copying a { ... } block.                    */
  research: {
    label: "Research",
    items: [
      {
        title: "Feature Learning in Neural Networks",
        meta:  "Advisor · Dr. Harish G. Ramaswamy · IIT Madras · 2023 — 2026",
        points: [
          "Derived a theoretical framework for feature learning in the Deep Linearly Gated Network (DLGN), with a path to extend the analysis to ReLU networks.",
          "Studying how pruning, knowledge distillation, and fine-tuning reshape a network's learned features, viewed through the same framework.",
        ],
      },
    ],
  },

  // /* ── 8. EXPERIENCE ───────────────────────────────────────────────────────  */
  // experience: {
  //   label: "experience",
  //   items: [
  //     {
  //       role:   "Associate Technical Consultant",
  //       org:    "Oracle Financial Services Software",
  //       period: "oct 2020 — aug 2022",
  //       points: [
  //         "Gathered requirements directly from customers, ran feasibility analysis, and built features for the Oracle Banking Payments module.",
  //         "Authored functional and design specification documents across projects.",
  //         "Led a team of four on the FLEXCUBE 12.2 → 14.5 upgrade for a U.K. bank.",
  //       ],
  //     },
  //   ],
  // },

  /* ── 9. EDUCATION ────────────────────────────────────────────────────────  */
  education: {
    label: "Education",
    items: [
      {
        degree: "M.S. (by Research), Computer Science",
        org:    "Indian Institute of Technology Madras",
        meta:   "2023 — 2026",
      },
      {
        degree: "B.E. Mechanical Engineering",
        org:    "Coimbatore Institute of Technology",
        meta:   "2016 — 2020",
      },
    ],
  },

  // /* ── 10. SKILLS ──────────────────────────────────────────────────────────  */
  // skills: {
  //   label: "skills",
  //   groups: [
  //     { name: "languages & libraries", items: ["Python", "PyTorch", "NumPy", "Pandas", "Matplotlib", "scikit-learn", "SQL"] },
  //     { name: "tools & frameworks",    items: ["Git", "Docker", "Weights & Biases", "LangChain"] },
  //     { name: "coursework",            items: ["Pattern Recognition & ML", "NLP", "Deep Learning", "Linear Algebra & Random Processes", "Advanced Data Structures & Algorithms"] },
  //   ],
  // },

  /* ── 11. FOOTER ──────────────────────────────────────────────────────────  */
  footer: "© 2026 Sri Saravanan R",

  /* ── 12. PLACEHOLDER PAGES (edit later) ──────────────────────────────────
     These control the projects.html and blog.html pages. For now they show a
     quiet "coming soon" note. When you're ready, set comingSoon to false and
     fill in the items / posts.                                                 */
  projectsPage: {
    label: "projects",
    comingSoon: true,
    note: "A curated selection is on the way.",
    items: [
      // Example format for later:
      // { title: "Qwen3-mini", meta: "pytorch · transformer from scratch",
      //   description: "A decoder-only transformer with GQA, RoPE, RMSNorm and SwiGLU.",
      //   href: "https://github.com/..." },
    ],
  },
  blogPage: {
    label: "blog",
    comingSoon: true,
    note: "Notes on feature learning and things I build. Coming soon.",
    posts: [
      // Example format for later:
      // { title: "What the NTK does and doesn't tell you", date: "2026-02-01",
      //   href: "https://..." },
    ],
  },

};
