const base = (folder) => `/portfolio2027/assets/projects-img/${folder}`;
const numbered = (folder, prefix, count) =>
  Array.from({ length: count }, (_, i) => `${base(folder)}/${prefix}${i + 1}-preview.webp`);

export const projects = [
  {
    id: "konfigurator",
    previewId: "konfigurator-preview",
    backgrounds: [`${base("konfigurator-pics")}/bg-konfigurator.webp`],
    frames: numbered("konfigurator-pics", "konfigurator", 7),
    title: "Konfigurator",
    role: "Webapp design & digital design for pitch deck",
    problem:
      "Configuring 2D/3D objects is complex by nature. The product needed an interface where users could build and manage configurable products without getting lost in technical detail.",
    processText:
      "Started with user onboarding and the first core modules, then moved on to the more complex components. Every module was designed in Figma and refined as the product grew.",
    decisionsText:
      "A guided onboarding flow and a consistent component system to keep advanced configuration options approachable.",
    outcomeText:
      "A cohesive product experience from first login to complex components, backed by a digital pitch deck that communicates the product vision.",
    description: (
      <>
        Owned end-to-end product design for a 2D/3D object configurator web app—taking it from
        user onboarding and early core modules all the way to complex components. I drove the UX/UI
        decisions and also crafted the digital pitch deck to bring the product vision to life.
      </>
    ),
  },
  {
    id: "regenlab",
    previewId: "regenlab-preview",
    backgrounds: [`${base("regenlab-pics")}/bg-regenlab.png`],
    frames: numbered("regenlab-pics", "regenlab", 6),
    title: "RegenLab®-Portal",
    role: "Platform web design & development",
    tools: "Wordpress, ACF,  Figma",
    problem:
      "RegenLab needed a bilingual portal where users could register, log in and easily find specialized content.",
    processText:
      "Designed the platform in Figma, then built it as a custom WordPress site with ACF, including email notification templates and a content hub.",
    decisionsText:
      "An ACF-powered hub with filtering by date, category and specialty, English and German versions, and custom email notifications.",
    outcomeText:
      "A responsive, bilingual platform with registration, login and a filterable content hub, delivered end to end.",
    description: (
      <>
        Designed and built a custom, responsive, bilingual (English &amp; German) WordPress platform
        for RegenLab. Includes user registration and login, custom email notification templates, and an
        ACF-powered hub with filtering by date, category, and specialty.
        <br />
        <br />
        Any edits or updates made after handoff don&apos;t reflect the original art direction.
      </>
    ),
  },
  {
    id: "horoscopeapp",
    previewId: "horoscopeapp-preview",
    backgrounds: [`${base("horoscopeapp-pics")}/bg-horoscopeapp.png`],
    frames: numbered("horoscopeapp-pics", "horoscopeapp", 3),
    title: "Black Horoscope",
    role: "App design & development",
    tools: "Kotlin, Android,  Figma",
    year: "2025",
    problem:
      "Most horoscope apps feel like a plain list of readings. The goal was an app with more personality and polish.",
    processText:
      "Designed the interface in Figma and built it natively with Kotlin in Android Studio, connecting to an API for the daily readings.",
    decisionsText:
      "Playful features such as a palm reader, a card wheel, sound effects and UI animations, plus light/dark mode switching.",
    outcomeText:
      "A working Android app that pairs interface design with native development. The code is public on GitHub.",
    description: (
      <>
        Built a mobile app in Android Studio with Kotlin focused on polish and personality: API-driven
        horoscope readings, a palm reader, a card wheel, sound effects, UI animations, and light/dark
        mode switching. A solid example of pairing interface design with native build work.
        <br />
        <br />
        Check out the repo here:{" "}
        <a
          href="https://github.com/ArtielSry/KotlinAndroidApp_Horoscope"
          target="_blank"
          rel="noreferrer"
          style={{ color: "black" }}
        >
          Black Horoscope on GitHub
        </a>
      </>
    ),
  },
  {
    id: "foodiebuddy",
    previewId: "foodiebuddy-preview",
    backgrounds: [`${base("foodiebuddy-pics")}/bg-foodiebuddy.png`],
    frames: numbered("foodiebuddy-pics", "foodiebuddy", 5),
    title: "FOODIE BUDDY",
    role: "App design",
    tools: "Figma",
    year: "2025",
    problem:
      "Discovering new recipes often feels scattered. The app needed a browsing experience that is quick, intuitive and fun.",
    processText:
      "Mapped the full user journey in Figma, from sign-up and profiles to country search and filters.",
    decisionsText:
      "A visual rhythm inspired by Instagram, with country search and filters as the main way to explore recipes.",
    outcomeText:
      "A complete app design covering the whole user journey, built to make recipe browsing feel effortless.",
    description: (
      <>
        Designed a social food app inspired by the visual rhythm of Instagram, built around discovering
        recipes. Mapped out the full user journey—from sign-up and profiles to country search and
        filters—so browsing feels quick, intuitive, and fun.
      </>
    ),
  },
   {
    id: "portimmo",
    previewId: "portimmo-preview",
    backgrounds: [
      `${base("portimmo-pics")}/bg-portimmo.webp`,
      `${base("portimmo-pics")}/bg-portimmo.webp`,
    ],
    frames: numbered("portimmo-pics", "portimmo", 6),
    title: "Portimmo GmbH",
    role: "Web design & development",
    tools: "Figma, Wordpress, AI",
    year: "2026",
    problem:
      "Portimmo GmbH needed a sharp, responsive real estate website with a visual identity of its own.",
    processText:
      "Took the project from early concept to launch: design in Figma, then development in WordPress.",
    decisionsText:
      "Custom typography, a defined color palette and structured multi-page layouts for a professional real estate presence.",
    outcomeText:
      "A responsive, multi-page real estate website, taken from concept to launch.",
    description: (
      <>
        Took full ownership of designing and developing a multi-page WordPress site for Portimmo
        GmbH, from early concept to launch. Established the visual identity—custom typography,
        color palette, and structured multi-page layouts—for a sharp, responsive real estate
        experience.
        <br />
        <br />
        Any edits or updates made after handoff don&apos;t reflect the original art direction.
      </>
    ),
  },
   

  {
    id: "beyondbusiness",
    previewId: "beyondbusiness-preview",
    // En el HTML original el mismo fondo aparece dos veces anidado.
    backgrounds: [
      `${base("beyondbusiness-pics")}/bg-beyondbusiness.webp`,
      `${base("beyondbusiness-pics")}/bg-beyondbusiness.webp`,
    ],
    frames: numbered("beyondbusiness-pics", "beyondbusiness", 6),
    title: "Beyond Business",
    role: "Web design & development",
    tools: "Figma, Wordpress",
    year: "2024",
    problem:
      "Jayson Denham's Beyond Business project needed a clear multi-page website with solid hierarchy and structure.",
    processText:
      "Designed the pages in Figma, then built them in WordPress with Elementor PRO.",
    decisionsText:
      "Clear hierarchy and structure across pages, with responsive behavior tuned for every screen size.",
    outcomeText:
      "A multi-page, responsive website designed and built end to end.",
    description: (
      <>
        Designed and built a multi-page, responsive website in WordPress and Elementor PRO for
        Jayson Denham&apos;s Beyond Business project, focusing on clear hierarchy, structure, and
        smooth responsiveness across screen sizes.
        <br />
        <br />
        Want more details on the build or process? Reach out and I&apos;ll be happy to walk you
        through it.
      </>
    ),
  },
  {
    id: "reunio",
    previewId: "reunio-preview",
    backgrounds: [`${base("reunio-pics")}/bg-reunio.png`],
    frames: numbered("reunio-pics", "reunio", 5),
    title: "REUNIO",
    role: "Web design & development",
    tools: "Figma, Wordpress",
    year: "2025",
    problem:
      "Sailrs GmbH needed a website that presents the Reunio software with a clean, modern feel.",
    processText:
      "Defined the color system, typography and visuals in Figma, then developed the site in WordPress.",
    decisionsText:
      "A curated color system and typography, subtle motion, and light/dark mode support.",
    outcomeText:
      "A custom, responsive WordPress site with a clean and modern identity for the Reunio software.",
    description: (
      <>
        Designed and developed a custom WordPress site for Sailrs GmbH centered on the Reunio
        software. Curated the color system, typography, visuals, and subtle motion for a clean,
        modern feel, complete with responsive layouts and light/dark mode support.
      </>
    ),
  },
  {
    id: "nebula",
    previewId: "nebula-preview",
    backgrounds: [`${base("nebula-pics")}/bg-nebulaskates.webp`],
    frames: numbered("nebula-pics", "nebula", 5),
    title: "Nebula Skates",
    role: "Web design & development",
    tools: "Figma, HTML, CSS, JS, GSAP",
    year: "2026",
    problem:
      "A personal sandbox to test pacing and energy in a skate shop landing page without relying on heavy frameworks.",
    processText:
      "Designed the page in Figma and built it with plain HTML, CSS and JavaScript, using GSAP for motion and transitions.",
    decisionsText:
      "Dynamic motion and transitions with GSAP over a lightweight stack, with no framework overhead.",
    outcomeText:
      "A personal landing page that keeps evolving as I continue iterating on its motion and rhythm.",
    description: (
      <>
        Personal project for a skate shop landing page where I play with dynamic motion and
        transitions using GSAP over clean HTML, CSS, and JavaScript—a sandbox for testing pacing and
        energy without heavy framework overhead.
        <br />
        <br />
        Still actively iterating on this one.
      </>
    ),
  },
  {
    id: "sound98",
    previewId: "sound-preview",
    backgrounds: [`${base("sound98-pics")}/bg-sound98.webp`],
    // Los nombres de este proyecto no siguen una numeración regular.
    frames: [
      "sound1-preview.webp",
      "sound981-preview.webp",
      "sound2-preview.webp",
      "sound3-preview.webp",
      "sound4-preview.webp",
      "sound5-preview.webp",
    ].map((file) => `${base("sound98-pics")}/${file}`),
    title: "SOUND98",
    role: "Web design",
    tools: "Figma",
    year: "2026",
    problem:
      "A guitar shop needed to feel lively and credible to buyers while keeping a strong brand presence.",
    processText:
      "Explored the concept in Figma, working on the flow and energy of the browsing experience.",
    decisionsText:
      "Layouts focused on energy, flow and brand presence, so browsing feels engaging rather than purely transactional.",
    outcomeText:
      "A web concept that shows how a guitar shop can feel lively, credible and engaging for buyers.",
    description: (
      <>
        Web concept for a guitar shop focused on energy, flow, and brand presence—designed to make
        browsing feel lively, credible, and engaging for buyers.
      </>
    ),
  },
 
];