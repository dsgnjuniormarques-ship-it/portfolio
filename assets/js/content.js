/*
  ============================================================
  ALL THE WORDS ON THE SITE LIVE HERE.
  Change text, add projects, add images: this is the only file
  you need to touch. Images go in the /images folder.

  An image is written like this:
    { src: "images/activate/hero.jpg", label: "Hero", ratio: "16/10" }
  While "src" is empty (""), the site shows a placeholder box
  with the label, so you can see where each image goes.
  ============================================================
*/

window.SITE = {
  name: "Evaldo Marques",
  fullName: "Evaldo Marques",
  email: "dsgn.juniormarques@gmail.com",
  linkedin: "https://www.linkedin.com/in/evaldomarques/",
  cv: "cv/Evaldo-Marques-CV.pdf",

  // SHA-256 of the case study password (currently "magic2026").
  // Ask Claude to change it, or generate a new hash at any SHA-256 tool.
  passwordHash: "d414cb41b60072f58df1789d129afdf4bbc480969bffd68192c32a957c3b2e0e",

  home: {
    // Hand-lettered hero. The first one shows on load, then they take turns:
    // the current one is wiped away and the next one is written in.
    // "split" is where line 1 ends (in % of the height), so each line is written in turn.
    // Leave split out for a drawing that should be written in one sweep.
    heroArt: [
      { src: "images/lettering/hero-1.svg", text: "Great design tickles the brain" },
      { src: "images/lettering/hero-2.svg", text: "Great design does not ask for permission", split: 41 },
      { src: "images/lettering/hero-3.svg", text: "Great design earns a second look", split: 52 },
      { src: "images/lettering/hero-4.svg", text: "Great design gets out of the way", split: 54 },
      { src: "images/lettering/hero-5.svg", text: "Great design makes you feel something", split: 52 }
    ],
    heroHoldSeconds: 8,       // how long each one stays before the next is written
    headline: "Designing delightful experiences.",
    intro: "Hello, I'm Evaldo, a product designer from Brazil, based in Stockholm. I've always been obsessed with excellence: designing the best I possibly could with whatever I had, whether that was a tight deadline, a small team or a brand made of circles and squares. For 12 years, mostly in startups and scale-ups, that has meant products clear enough to trust and crafted enough to enjoy.",
    featuredTitle: "Case studies",
    featuredArt: "",          // e.g. "images/lettering/featured-work.svg"
    otherTitle: "Projects",
    otherTitleAlt: "Eye candy",
    questsTitle: "Side quests",
    questsIntro: "Hackathons, hiring challenges, university projects and things I made for fun.",
    otherArt: "",
    peopleTitle: "People that love working with me",
    peopleArt: ""
  },

  // Replace with real quotes, names and roles.
  // Real words from colleagues (lightly trimmed). Add surnames if they want them.
  testimonials: [
    { text: "I don't think I've ever seen a higher degree of \u201cfirst draft excellence\u201d from a designer during my career. You are GOOD and FAST. When you speak, others listen.", name: "Emilie Ljungdal", role: "Product Manager", url: "https://www.linkedin.com/in/emilie-ljungdal/" },
    { text: "Simply one of the best colleagues I've ever worked with. If we ever feel stuck, he has a remarkable ability to help us break free, think outside the box, and bring fresh perspectives.", name: "Elena Gjeroska", role: "Staff Designer", url: "https://www.linkedin.com/in/elena-geroska/" },
    { text: "He doesn't just want to design a B2B app, he designs delightful experiences that make the user enjoy using the app, not just make it through.", name: "Alexander Ross Billington", role: "Product Manager", url: "https://www.linkedin.com/in/alexander-ross-billington-0a2a1090/" },
    { text: "A real mood raiser, and a significant factor in bringing the team together. He takes feedback very well, with an open mind, while explaining the train of thought behind his design.", name: "Bj\u00f6rn Ekengren", role: "Senior Engineer", url: "https://www.linkedin.com/in/bj%C3%B6rn-ekengren-12a734/" },
    { text: "Really good at making people feel comfortable. Willing to help out, and doesn't only look at his own team.", name: "Nina Holtz", role: "Head of Product", url: "https://www.linkedin.com/in/nina-holtz-0002a330/" }
  ],

  // ---------- FEATURED CASE STUDIES (password protected) ----------
  caseStudies: [
    {
      slug: "delightful-charts",
      name: "Delightful Charts",
      company: "Funnel",
      year: "2026",
      line: "Designing a vision for how marketing data earns attention",
      tags: ["Data visualization", "Interaction design", "Motion", "AI"],
      thumb: { src: "images/charts/thumb.webp", label: "Delight is how data earns attention" },
      title: "Delightful Charts.",
      subtitle: "A vision for how marketing data earns attention.",
      context: ["Funnel", "2026", "Vision work", "Data visualization"],
      summary: ["Dashboards are where our customers spend their time with data, and most charts in the market look and behave the same. I believed charts could do more: invite touch, tell a story and earn trust.",
        "So I designed a vision for how Funnel shows data, and built it as a working prototype the whole company can click through."],
      outcomes: [
        "I built an interactive vision prototype that defines how Funnel charts should look, move and behave",
        "I designed 9 chart types, each with one signature interaction, plus ad creative widgets",
        "I designed a widget taxonomy: one scalable frame for every widget type, from scorecards to AI-built blocks",
        "I defined a motion grammar that ships as tokens next to color and type",
        "I designed how AI builds custom widgets on top of real, live Funnel charts"
      ],
      heroImages: [],
      stats: [],
      sections: [
        { type: "decision", heading: "Set a new bar for how marketing data is seen",
          text: "Other tools give you the result. A delightful chart helps you understand it: it tells you what you're looking at, lets you poke at it and shows you how it got there. That's the difference I wanted people to feel, and a reason to choose the product. Delight isn't decoration here. It's how the product earns trust." },
        { type: "decision", heading: "Explore the vision",
          text: "Click around. Every chart responds to touch, all with example data.",
          prototype: { src: "prototypes/delightful-charts.html", label: "The Delightful Charts vision: an interactive prototype", w: 1440, h: 900 } },
        { type: "decision", heading: "Three signature moments",
          text: ["I defined three behaviors that make a chart feel like Funnel, used everywhere. The headline number is the tooltip: drag across a line and the big number follows your finger, so no hover box covers the data. Same data, new shape: when a view changes, every mark travels to its new place, so people never lose track. And the table is always one click away, in sync with the chart.",
                 "Every chart type then gets one signature interaction of its own, from sorting bars with a click to scrubbing a scorecard's sparkline."],
          image: { src: "images/charts/types.webp", label: "Chart types, each with one signature interaction", ratio: "1600/1048" } },
        { type: "decision", heading: "One frame for every widget",
          text: ["Delight doesn't scale if every chart is designed one by one. So I designed a widget taxonomy: one frame that every Funnel widget shares, whether it's built by a person, picked from a menu or written by AI. It defines every element a widget can have, from the title and insight to the big number, legend, data table, source and freshness.",
                 "Each zone stays in the same place at every size, and each widget type simply switches zones on or off. That makes the system scalable: it accounts for every use case we have, from scorecards and line charts to creatives and custom AI blocks, without ever losing the Funnel identity."],
          carouselRatio: "16/10",
          carousel: [
            { src: "images/charts/tax-1-anatomy.webp", label: "Every element any widget can have, in one frame" },
            { src: "images/charts/tax-2-sizes.webp", label: "Small or large, every zone stays in its place" },
            { src: "images/charts/tax-3-switch.webp", label: "The same frame, switched on and off per widget type" },
            { src: "images/charts/tax-4-master.webp", label: "Every element at once, drawn with design tokens" },
            { src: "images/charts/tax-5-content.webp", label: "Filled in, before the chart details" }
          ] },
        { type: "decision", heading: "Motion with meaning",
          text: "Motion only helps if it's consistent. I designed a small motion grammar, a few timings used everywhere: fast for touch, slower for meaning. It ships as tokens next to color and type, so engineers and AI agents use the same rules." },
        { type: "decision", heading: "Let AI write the block, keep the chart real",
          text: ["AI always starts from our good defaults: our chart types, tokens and components. It writes a custom block only when nothing fits, and even then it places real Funnel charts inside it, so numbers stay live, themed and checked.",
                 "People can always build the chart they want. When a choice works against reading the data, we say so once, build it anyway, and keep our recommendation one click away."] }
      ],
      tradeoff: "This is a vision, not a shipped feature. Building all of it at once would take far more than our team, so the vision gives us a direction to grow into, one chart and one interaction at a time.",
      learned: "Delight is how data earns attention. When a chart responds to you, you trust it more and understand it faster."
    },
    {
      slug: "activate",
      name: "Activate",
      company: "Funnel",
      year: "2025",
      line: "Building a 0 to 1 product",
      tags: ["0 to 1", "B2B SaaS", "Integrations"],
      thumb: { src: "images/activate/thumb.webp", label: "Field mapping and advanced settings in Activate" },
      title: "Activate.",
      subtitle: "Building a 0 to 1 product to solve signal loss for marketers.",
      context: ["Funnel", "Launched 2025", "Product Designer", "1 PM · 4 engineers"],
      summary: "With cookies disappearing and privacy rules like GDPR, tracking a customer journey online has never been harder. Ad platforms lose sight of which campaigns actually drive conversions, so marketers spend without knowing what works. Activate sends conversion data back to platforms like Google, Meta and LinkedIn automatically, so they can attribute and optimize based on real business outcomes.",
      outcomes: [
        "Integrations with 7 platforms: Google Ads, Meta, LinkedIn, Microsoft, TikTok, Snapchat and Pinterest",
        "Adopted by agencies and in-house teams across the US and Europe, with agencies making up nearly half of users",
        "I introduced it to customer-facing teams in Boston and Stockholm, with sales materials I designed for each team",
        "Featured in a YouTube video, later cut into ads for LinkedIn, Facebook and Instagram"
      ],
      heroImages: [
        { src: "images/activate/nav.webp", label: "Activate in Funnel's navigation: signals, enhanced signals, audiences, customer journeys, data quality and coverage", ratio: "1/1", narrow: true },
        { src: "images/activate/sketch.webp", label: "Early exploration: the same screen as a sketch, questions and all", ratio: "2000/914" }
      ],
      stats: [
        { n: "7", label: "ad platforms connected, from Google to Pinterest" },
        { n: "~15", label: "design partner sessions, 1 to 3 per release" },
        { n: "2", label: "cities on the launch tour: Boston and Stockholm" },
        { n: "+10", label: "launch materials: video, sales materials, knowledge base articles and case studies" }
      ],
      sections: [
        { type: "decision", heading: "Reframe the problem",
          text: "We had 50 paying customers and a goal of 1,000 by next year. The team was focused on moving data from A to B, and incremental releases wouldn't get us there. So I designed and ran a vision workshop with our PM and engineers to step back and think bigger.",
          steps: [
            ["Ice breaker.", "It's 2040, and there's a museum exhibit called 'The Way We Worked in the 2020s'. What's in it?"],
            ["Where we are now.", "50 customers, 1,000 to go. Setting the tone for what we could become."],
            ["Reality map.", "What's holding us back, and where do we already shine?"],
            ["Dreaming big.", "No constraints, no backlog."],
            ["Inspiration wall.", "Patterns from other products worth stealing."],
            ["A day in the life.", "A marketer's day once Activate is everything we believe it can be."],
            ["One step closer.", "What can we do now to move toward 1,000 users?"]
          ],
          after: "Afterwards I used AI to turn the board into three artifacts: a list of feature gaps, a set of quotes from future users on how Activate changed their work, and a press release announcing our 1,000th customer. The team left excited, because we were building something bigger.",
          carouselRatio: "16/10",
          carousel: [
            { src: "images/activate/ws-1-icebreaker.webp", label: "Ice breaker: Funnel in 2040" },
            { src: "images/activate/ws-2-where-we-are.webp", label: "Where we are now: 50 customers, aiming for 1,000" },
            { src: "images/activate/ws-3-reality-map.webp", label: "Reality map: what holds us back, and where we shine" },
            { src: "images/activate/ws-4-inspiration.webp", label: "Inspiration wall: patterns from other products" },
            { src: "images/activate/ws-5-day-in-life.webp", label: "A day in the life of a marketer using Activate" },
            { src: "images/activate/ws-6-ai-artifacts.webp", label: "AI-made artifacts: feature gaps, future user quotes and a press release" }
          ] },
        { type: "decision", heading: "Design the vision, ship the slice",
          text: ["From the workshop, I designed the vision for Activate: every offering in one place, from signals and audiences to customer journeys and data quality, with AI built into the flow instead of sitting beside it. Funnel AI opens next to the signal you're creating and already knows the context. Even a technical setup should feel calm and guided.",
                 "What we released was a slimmed-down version. It kept the same design for the core elements but left AI out. Building it would have needed the whole company behind it, and it wasn't a company priority yet."],
          carouselRatio: "2000/1271",
          carousel: [
            { src: "images/activate/vision-1-signal.webp", label: "Creating a signal: destination, field mapping and sensible defaults" },
            { src: "images/activate/vision-2-ai.webp", label: "Funnel AI in context, right next to the setup" },
            { src: "images/activate/vision-3-preview.webp", label: "Data preview: see exactly what gets sent before you send it" }
          ] },
        { type: "decision", heading: "Design for the parts we didn't own",
          text: "Each of the 7 ad platforms has its own rules, and part of the job, tracking, happens outside Funnel. We couldn't build all of it. So I removed every bit of friction I could inside the product, and designed the knowledge around it: help articles for every step of a conversion upload, and sales materials that let customer-facing teams explain Activate with confidence.",
          carouselRatio: "16/10",
          carousel: [
            { src: "images/activate/kb-search.webp", group: "Knowledge base", label: "Every step of a conversion upload has an article" },
            { src: "images/activate/kb-article.webp", group: "Knowledge base", label: "Conversion uploads: the overview article" },
            { src: "images/activate/sales-cover.webp", group: "Sales materials", label: "Funnel Activate: an introduction deck" },
            { src: "images/activate/sales-journey-title.webp", group: "Sales materials", label: "From start to success: the Activate user journey" },
            { src: "images/activate/sales-journeys.webp", group: "Sales materials", label: "High-level user journeys for 3 types of customer" }
          ] },
        { type: "video", youtube: "J1AJcvoiaQQ", label: "Activate explained" },
        { type: "decision", heading: "Validate with every release", text: "I worked with design partners from the start, and put every meaningful update in front of 1 to 3 customers, about 15 conversations in total. I also mined Gong sales calls to hear how prospects described the problem in their own words, which kept every release grounded in real needs.", image: { src: "images/activate/gong-insights.webp", label: "Gong calls: what prospects said about conversions", ratio: "1350/1084" } }
      ],
      tradeoff: ["Our ambitions were bigger than our team. I mapped the features that mattered most from customer feedback, and designed how each one would fit into the product.", "Then I made the call to go deep instead of wide: one feature, conversion uploads, expanded to as many ad platforms as possible, with the same consistent experience on every one of them."],
      learned: "A product can be great and still depend on things it doesn't control. Designing the knowledge around it mattered as much as the screens."
    },
    {
      slug: "illustration-system",
      name: "Funnel Illustration System",
      company: "Funnel",
      year: "2026",
      line: "Bringing the brand into the product, one empty state at a time",
      tags: ["Design systems", "Brand", "Motion"],
      thumb: { src: "images/illustration/thumb.webp", label: "The illustration set in Figma" },
      title: "Funnel Illustration System.",
      subtitle: "Translating our brand into the product to create delightful experiences.",
      context: ["Funnel", "2026", "Self-initiated", "With Creative Director, visual designer, staff designer, VP of Product"],
      summary: ["I started this because I wanted Funnel to feel more delightful to use. Our brand had a strong visual identity, but very little of it reached the product. Empty states and system messages felt like dead ends instead of next steps.",
        "I drove it alongside my main projects, with a brand toolkit of little more than circles and squares. So motion became the way to tell the story."],
      outcomes: [
        "15 animated empty state illustrations: 6 for system feedback, 9 for feature introduction",
        "An empty states page in our design system, built around 2 components",
        "PRs to every team, so the new components are live across the product",
        "Scaffolding that lets a future brand or illustration change roll out from one place"
      ],
      heroImages: [
        { src: "images/illustration/docs.mp4", poster: "images/illustration/docs.jpg", label: "The illustration system as it lives today in our design system documentation", ratio: "1600/1004" }
      ],
      stats: [
        { n: "15", label: "animated empty state illustrations" },
        { n: "7", label: "products studied, from Stripe to Duolingo" },
        { n: "~7", label: "teams that adopted the components" },
        { n: "2", label: "design system components: system feedback and feature introduction" }
      ],
      sections: [
        { type: "decision", heading: "Study who does it best",
          text: "I broke down how 7 products use illustration, from Stripe and Wise to Mailchimp and Duolingo, scoring each on onboarding, empty states, system feedback, conceptual and merchandising moments. I also audited what Funnel already had, and collected moments of delight from mobile apps. The big lesson: in product, illustration isn't decoration. It needs a clear purpose and shouldn't steal attention from the next step.",
          carouselRatio: "16/9",
          carousel: [
            { src: "images/illustration/research-1-benchmark.webp", label: "Benchmark: 7 products scored across 5 types of illustration moments" },
            { src: "images/illustration/research-2-wise.webp", label: "Wise: expressive visuals that never overpower the content" },
            { src: "images/illustration/research-3-stripe.webp", label: "Stripe: illustration with restraint, but an unclear role at times" },
            { src: "images/illustration/research-4-funnel-audit.webp", label: "Audit: how Funnel's brand already showed up in and around the product" },
            { src: "images/illustration/research-5-delight.webp", label: "Moments of delight: celebrations and confirmations from mobile apps" }
          ] },
        { type: "decision", heading: "Tell the story with motion",
          text: ["Our brand guidelines gave me circles and squares, and not much else. So instead of drawing more, I let movement carry the meaning. I used Claude Design to flesh out concepts and motion: Connect shows the data hub growing as more data flows in. Not found shows the system searching and coming back empty-handed. Empty tells you there's nothing here yet.",
                 "Every illustration explains at a glance what's happening behind the scenes, carries the brand's feeling and nudges people toward their next step."],
          image: { src: "images/illustration/motion.mp4", poster: "images/illustration/motion.jpg", label: "The illustrations in motion", ratio: "1400/878" } },
        { type: "decision", heading: "Ship it as a system, not a set of pictures",
          text: "I polished everything in Figma, took it back to Claude for cleaner design and motion, then used Cursor to build it into our design system. I created two components, empty state system feedback and empty state feature introduction, plus an empty states page where teams pick the one that fits their use case and the illustration that tells their story best. Then I opened the PRs and made sure every team updated their pages.",
          carouselRatio: "2000/589",
          carousel: [
            { src: "images/illustration/product-dashboards.webp", label: "Feature introduction: dashboards" },
            { src: "images/illustration/product-data-requests.webp", label: "Feature introduction: data requests" },
            { src: "images/illustration/product-chat-history.webp", label: "System feedback: no chats yet" }
          ] }
      ],
      quote: { text: "You did not only solve one empty state. You started thinking about how illustrations should work across Funnel as a system.", by: "My manager" },
      tradeoff: ["I wanted the illustrations to be more complex and modern, to challenge how plain our app felt. But our brand identity didn't allow that much boldness.", "So instead of fighting the brand, I let motion carry the delight. Simple shapes, but moving with meaning."],
      learned: "I learned to balance design excellence with the time I actually had, and that real value for users doesn't have to wait for perfect. Also: being designer, developer and PM at the same time is hard. Fun, but hard."
    },
    {
      slug: "marketing-reporting",
      name: "Marketing Reporting",
      company: "Funnel",
      year: "2026",
      line: "Rethinking how people build dashboards, with AI and on their own",
      tags: ["AI", "Data visualization", "Redesign"],
      thumb: { src: "images/reporting/thumb.webp", label: "Clarity, not clutter: AI in dashboards" },
      title: "Marketing Reporting.",
      subtitle: "Rethinking how people build dashboards, with AI and on their own.",
      context: ["Funnel", "2026, in progress", "Lead designer on Reporting", "1 PM · 3 engineers"],
      summary: ["Almost 50% of Funnel customers use dashboards, and they get real value from them. But building one hasn't kept up with what people expect today, and Funnel wants to become AI-native.",
        "We're a small team with plenty of competing priorities. So I'm leading an effort to rethink the experience, grounded in customer feedback and usability best practices, and to show where it could go."],
      outcomes: [
        "I built a working prototype of the vision: AI built into the product, UX improvements and small moments of delight",
        "I created a presentation explaining the concept of AI in dashboards",
        "Low-hanging improvements now prioritized with the team and validated with customers, to decide what to build first"
      ],
      heroImages: [
        { src: "images/reporting/current.mp4", poster: "images/reporting/current.jpg", label: "The current experience: customers get real value from it, and now it's time to make it delightful", ratio: "1600/1002" }
      ],
      stats: [
        { n: "~50%", label: "of Funnel customers use dashboards" },
        { n: "5", label: "people on the team: 3 engineers, 1 PM and me" }
      ],
      sections: [
        { type: "decision", heading: "Listen at scale", text: "I pulled signals from our user-needs channel, customer-facing teams, recorded customer calls, PMs' conversations with customers, and senior engineers who had worked on the product for years. The same themes kept coming back: dashboards look outdated, it's not clear if you're editing or viewing, people want more control over the look, and exploring data feels like something might break." },
        { type: "decision", heading: "Prototype the vision",
          text: "The prototype is our current vision for dashboards. It brings three things together: AI features built into the product, UX improvements to everyday tasks, and micro-interactions that add small moments of delight.",
          after: "It also surfaced a lot of smaller, low-hanging fruit. We're prioritizing those together as a team and validating them with customers, so we build what matters most first. Go ahead, click around.",
          prototype: { src: "prototypes/reporting-vision.html", label: "The dashboards vision: a clickable prototype made in Claude Design", w: 1440, h: 900 } },
        { type: "decision", heading: "Frame the conversation", text: ["The prototype touched much more than AI. So before each session, I used a short presentation to align stakeholders on what it was about, and what we should focus on that day. When the work goes beyond the brief, framing the discussion is what keeps it useful.", "And going beyond the brief is often the point. People experience a product as a whole, so designing only the piece you were asked for rarely wins."],
          carouselRatio: "16/9",
          carousel: [
            { src: "images/reporting/deck-1-title.webp", label: "Clarity, not clutter: AI in dashboards" },
            { src: "images/reporting/deck-2-context.webp", label: "Context: better, not just more" },
            { src: "images/reporting/deck-3-reframe.webp", label: "Reframe: what if we redesigned how people interact with dashboards?" },
            { src: "images/reporting/deck-4-shift.webp", label: "The shift: always know if you're viewing or editing" },
            { src: "images/reporting/deck-5-key-moments.webp", label: "Key moments: same dashboards, three jobs to be done" },
            { src: "images/reporting/deck-6-out-loud.webp", label: "Setting expectations: fidelity, scope, writing and edge cases" }
          ] }
      ],
      learned: "Still in progress, but it's already changing how I think. AI isn't a feature, it's a mindset. It sets a different tone, and it's a different game."
    },
    {
      slug: "solutions-hub",
      name: "Solutions Hub",
      company: "Funnel",
      year: "2023",
      line: "Helping new users find value on their own, from the first click",
      tags: ["Product-led growth", "Onboarding", "Research"],
      thumb: { src: "images/solutions-hub/thumb.webp", label: "Onboarding: what type of business are you?" },
      title: "Solutions Hub.",
      subtitle: "Designing for product-led growth.",
      context: ["Funnel", "2023", "Product Designer", "Product-led growth team"],
      summary: "In 2023 Funnel opened free sign-ups for everyone. That meant new users had to find value on their own, quickly, without a sales call. I was handpicked as the designer for the team that owned acquisition, activation, monetisation and onboarding.",
      outcomes: [
        "37% increase in adoption of our dashboard feature",
        "34% more sales-qualified leads, because users could try the product and see its value first",
        "Components I designed for onboarding were reused across other parts of the product"
      ],
      heroImages: [
        { src: "images/solutions-hub/welcome.webp", label: "Onboarding starts by asking who you are", ratio: "2000/1422" },
        { src: "images/solutions-hub/custom-fields.webp", label: "Ready-made custom fields map cross-channel data", ratio: "2000/1422" }
      ],
      stats: [
        { n: "+37%", label: "dashboard feature adoption" },
        { n: "+34%", label: "sales-qualified leads" },
        { n: "40+", label: "slides of research synthesis" }
      ],
      sections: [
        { type: "decision", heading: "Build the case with research", text: "I spent weeks gathering insights from marketing, customer success, partners, past interviews with agencies and benchmarks of other tools, and turned them into a 40+ slide synthesis that shaped the work." },
        { type: "decision", heading: "Connect the website and the product", text: "I designed Solutions Hub, a library of ready-made solutions that links the website to the app. New users pick a use case, self-serve their way to a free account and start from something useful instead of a blank page. A first moment that feels welcoming, not empty.", image: { src: "images/solutions-hub/hub-page.webp", label: "The full Solutions Hub page", caption: "The full Solutions Hub page. Scroll inside to see it all.", ratio: "784/2576", scroll: true } },
        { type: "decision", heading: "Onboard people by who they are", text: "Agencies see and use Funnel differently from in-house marketers, even without extra benefits. So I designed tailored onboarding paths, each with a few simple, friendly ways to start seeing value.", image: { src: "images/solutions-hub/agencies.webp", label: "Agencies get offered assisted onboarding, not a sales call", ratio: "2000/1422" } },
        { type: "image", image: { src: "images/solutions-hub/workspace.webp", label: "Agency path: set up the first client workspace", ratio: "2000/1422" } }
      ],
      learned: "Personalizing an experience doesn't need new features. Sometimes it just needs a different first step."
    }
  ],

  // ---------- SIDE QUESTS (fun, challenges, school) ----------
  sideQuests: [
    {
      slug: "ai-hackathon", group: "UX & UI design", category: "Product design", thumb: "images/sq/hackathon/final-1.webp", name: "A new home for Funnel", company: "Funnel AI hackathon",
      description: "Three days, two developers, one PM and me, in the year AI exploded. We ran it like a design sprint around one question: what if the first thing you saw in Funnel wasn't settings, but what's happening in your business? I designed a home page that turns data into insights you can follow, pin and dig into, like a news feed for your marketing. It stayed a concept, but it was a great excuse to imagine Funnel with AI at its core.",
      tags: ["Hackathon", "Design sprint", "AI"],
      images: [
        { src: "images/sq/hackathon/wire-1.webp", label: "First pass: data summary, activity and insights", ratio: "1440/1415" },
        { src: "images/sq/hackathon/wire-2.webp", label: "Insights you follow", ratio: "1440/1084", pair: true },
        { src: "images/sq/hackathon/wire-3.webp", label: "Insights as a news feed", ratio: "1440/1084", pair: true },
        { src: "images/sq/hackathon/final-1.webp", label: "The home page, with a feed of insights per data source", ratio: "1800/1881" },
        { src: "images/sq/hackathon/final-2.webp", label: "Opening an insight: new customer countries found", ratio: "1800/1881" }
      ]
    },
    {
      slug: "itchy", group: "UX & UI design", category: "Product design", thumb: "images/sq/itchy/survey-start.webp", name: "Itchy", company: "Hiring challenge",
      description: "Itchy makes skincare for people with eczema, and some of its products need a prescription. Until Itchy has its own dermatologists, my idea was to help people find a good one who prescribes what their skin actually needs, not what helps our sales. Starting with care builds trust, and once that relationship exists, people are more open to trying the rest of the range. I sketched the flow first, then designed a short survey that connects people with a dermatologist.",
      tags: ["Hiring challenge", "E-commerce", "Health"],
      images: [
        { src: "images/sq/itchy/sketch-1.webp", label: "Sketch: the shop, with a path for people without a prescription", ratio: "1200/1793", pair: true },
        { src: "images/sq/itchy/sketch-2.webp", label: "Sketch: the questions, step by step", ratio: "1200/1793", pair: true },
        { src: "images/sq/itchy/survey-start.webp", label: "\"To help you find a dermatologist, we need to ask you some questions\"", ratio: "1440/820" },
        { src: "images/sq/itchy/survey.webp", label: "The survey, one question at a time", ratio: "1440/2007" },
        { src: "images/sq/itchy/products.webp", label: "Shop: buy now, or find a dermatologist first", ratio: "1440/2800" },
        { src: "images/sq/itchy/done.webp", label: "Done: the dermatologist details arrive by email", ratio: "1440/1930" }
      ]
    },
    {
      slug: "gloot", group: "UX & UI design", category: "Product design", thumb: "images/sq/gloot/tournament.webp", name: "Casual gaming tournaments", company: "Hiring challenge for G-Loot",
      description: "The challenge: design a platform where casual gamers can jump into free tournaments. I started on paper, then built a small style guide with color, type, icons and components, and designed the landing page, the start page and a tournament page.",
      tags: ["Gaming", "Hiring challenge", "UI"],
      images: [
        { src: "images/sq/gloot/sketch.webp", label: "Sketches: the landing page", ratio: "1440/2069", pair: true },
        { src: "images/sq/gloot/icons.webp", label: "Sketches: icons and components", ratio: "1440/1969", pair: true },
        { src: "images/sq/gloot/landing.webp", label: "Landing page", ratio: "1440/3305" },
        { src: "images/sq/gloot/start.webp", label: "Start page: tournaments and teams", ratio: "1440/2153" },
        { src: "images/sq/gloot/tournament.webp", label: "Tournament page", ratio: "1440/1431" }
      ]
    },
    {
      slug: "furiend", group: "UX & UI design", category: "Product design", name: "FURiend", company: "Hiring challenge",
      description: "Millions of animals are waiting in shelters and foster homes. The challenge was to help people find a pet that matches their lifestyle, considering breed, gender, age and health. A quick, fun one: 6 to 8 hours, from research to a mobile home screen that feels happy, vibrant and reliable.",
      tags: ["Mobile", "Hiring challenge"],
      images: [
        { src: "images/sq/furiend/screen-1.webp", label: "Start", ratio: "375/640", trio: true },
        { src: "images/sq/furiend/screen-2.webp", label: "Search", ratio: "375/640", trio: true },
        { src: "images/sq/furiend/screen-3.webp", label: "Meet your new furiend", ratio: "375/650", trio: true }
      ]
    },
    {
      slug: "planet9", group: "Marketing & communication", category: "Marketing", thumb: "images/sq/planet9/logo.webp", name: "Planet 9", company: "Hiring challenge · Early 2021",
      description: "The brief was the brandbook itself: create an identity for Planet 9, \"The New Earth\". So I let the planet introduce itself. Modern, colorful, simple yet complex, and a bit cheeky: \"What would you expect from a new planet, am I right?\" Logo, color, type and graphic elements, all in its own voice.",
      tags: ["Brand identity", "Hiring challenge"],
      images: [
        { src: "images/sq/planet9/hey-you.webp", label: "\"Hey you! Nice to meet you, I am Planet 9.\"", ratio: "1800/1012" },
        { src: "images/sq/planet9/logo.webp", label: "Logo, horizontal and negative versions", ratio: "1800/1012" },
        { src: "images/sq/planet9/colors.webp", label: "\"Colors never been so cool\"", ratio: "1800/1012" },
        { src: "images/sq/planet9/type.webp", label: "Typography", ratio: "1800/1012" },
        { src: "images/sq/planet9/elements.webp", label: "Graphic elements", ratio: "1800/1012" }
      ]
    },
    {
      slug: "like", group: "Marketing & communication", category: "Marketing", name: "Like", company: "Campaign concept",
      description: "Like was an agency specialized in executive presentations. To sell the campaign idea, I made this key visual: the same steak, served two ways. \"The presentation is the main course.\" The full campaign would repeat it across different images, with the same content and a completely different presentation. Because that's exactly what Like does.",
      tags: ["Campaign", "Art direction"],
      images: [
        { src: "images/sq/like/key-visual.webp", label: "\"The presentation is the main course\"", ratio: "1600/1200" }
      ]
    },
    {
      slug: "froot-loops", group: "Marketing & communication", category: "Marketing", thumb: "images/sq/frootloops/poster.webp", name: "Froot Loops", company: "Photography course",
      description: "The brief: set up a breakfast table, shoot it and build a campaign from the pictures. We shot the photos as a team, and my creative partner and I took on the visual design and the copy. A cereal that's all about color deserved an explosion of it. \"How about starting your day with more color?\" Honestly, one of the most fun projects I've ever done.",
      tags: ["Photography", "Art direction", "Copywriting"],
      images: [
        { src: "images/sq/frootloops/banner-wide.webp", label: "\"How about starting your day with more color?\"", ratio: "2000/667" },
        { src: "images/sq/frootloops/banner.webp", label: "\"Only those who've tried it know what it's like to start the day with more color.\"", ratio: "2000/900" },
        { src: "images/sq/frootloops/poster.webp", label: "Poster", ratio: "1400/1980", narrow: true }
      ]
    },
    {
      slug: "pringles", group: "Marketing & communication", category: "Packaging", name: "Pringles, 1920s edition", company: "Packaging design course",
      description: "What if Pringles had launched in the 1920s? An Art Deco take on the can, the label and the lid, with an aged texture and a mustache that fits right in.",
      tags: ["Packaging", "Illustration"],
      images: [
        { src: "images/sq/pringles/can.webp", label: "The can", ratio: "1/1", pair: true },
        { src: "images/sq/pringles/lid.webp", label: "The lid", ratio: "1/1", pair: true },
        { src: "images/sq/pringles/label.webp", label: "The label", ratio: "1800/1579" }
      ]
    },
    {
      slug: "la-boca", group: "Marketing & communication", category: "Marketing", thumb: "images/sq/laboca/tango.webp", name: "La Boca", company: "Agex, our university agency",
      description: "At university, our agency Agex worked with real clients. La Boca, an Argentinian restaurant, wanted digital marketing and branding inside the restaurant that made the most of being Argentinian. The concept: bring customers closer to Argentina, so they learn about its culture and feel immersed in it, from tango and Buenos Aires to bife de chorizo and dulce de leche.",
      tags: ["Branding", "Social", "Real client"],
      images: [
        { src: "images/sq/laboca/cover.webp", label: "La Boca", ratio: "1353/703" },
        { src: "images/sq/laboca/tango.webp", label: "Posters: tango", ratio: "1600/2270", pair: true },
        { src: "images/sq/laboca/buenos-aires.webp", label: "Posters: Buenos Aires", ratio: "1600/2270", pair: true },
        { src: "images/sq/laboca/bife.webp", label: "Bife de chorizo", ratio: "1600/2270", pair: true },
        { src: "images/sq/laboca/postcard.webp", label: "A postcard from Argentina", ratio: "1600/2270", pair: true },
        { src: "images/sq/laboca/posts.webp", label: "Social posts", ratio: "1353/703" }
      ]
    }
  ],

  // ---------- OTHER PROJECTS (public, the wall) ----------
  projects: [
    {
      slug: "advanced-measurement", name: "Making data science accessible to marketers", company: "Advanced Measurement, Funnel", year: "2026", category: "Product design",
      thumb: { src: "images/advanced-measurement/thumb.webp", label: "Media Plans overview" },
      description: "Advanced Measurement is Funnel's most premium product, built by a team of data scientists in Hamburg. In a short, focused collaboration, I simplified the UI and rebuilt the Media Plan flow around how marketers actually think, replacing data science lingo with marketer language. A big part of the work was also helping the team rebrand the platform to follow Funnel's design system and guidelines. The feedback was so good the team asked me to stay, but other priorities ended the collaboration. It was a great chance to go deep on data science and data visualization.",
      quote: "Oh, right, of course. It makes so much more sense. Let's just build it.",
      quoteBy: "The Hamburg team",
      stats: [],
      tags: ["UX design", "Data visualization", "Redesign"],
      images: [
        { src: "images/advanced-measurement/media-plans.webp", label: "Media Plans: every plan and its goal at a glance", ratio: "4/3" },
        { src: "images/advanced-measurement/create-media-plan.webp", label: "Creating a media plan in marketer language", ratio: "1/1", narrow: true },
        { src: "images/advanced-measurement/plan-results.webp", label: "Plan results: current vs optimal spend", ratio: "1440/1564" },
        { src: "images/advanced-measurement/chart-detail.webp", label: "Current vs optimal performance by day", ratio: "1/1", pair: true },
        { src: "images/advanced-measurement/plan-cards.webp", label: "Plan cards with goal and status", ratio: "1/1", pair: true }
      ]
    },
    {
      slug: "livelo-campaigns", name: "Livelo On and Off Campaigns", company: "Livelo", year: "2017–19", category: "Marketing",
      thumb: { src: "images/livelo-campaigns/thumb.webp", label: "Junte + pontos com muito mais liberdade" },
      description: "Livelo ran like an e-commerce business: new campaigns every month, some of them huge, on top of brand initiatives and always-on campaigns, online and offline. I led design through it, with designers reporting to me and 2 agencies alongside us. I took the most urgent work myself and routed the rest across the team and agencies. I lost count of how many ads I designed, and kept that pace month after month.",
      stats: [],
      tags: ["Art direction", "Campaigns", "Print · OOH"],
      images: [
        { src: "images/livelo-campaigns/liberdade.webp", label: "Print: Junte + pontos com muito mais liberdade", ratio: "1800/1576" },
        { src: "images/livelo-campaigns/shop-and-earn.webp", label: "Print: earn points with partner stores", ratio: "1800/1583" },
        { src: "images/livelo-campaigns/fathers-day.webp", label: "Print: Father's Day partner campaign", ratio: "1767/1547" },
        { src: "images/livelo-campaigns/livelo-empresas.webp", label: "Livelo Empresas: incentive and loyalty for companies", ratio: "1669/2173", pair: true },
        { src: "images/livelo-campaigns/brand-banner.webp", label: "Event banner: Seus pontos. Suas escolhas.", ratio: "1800/3030", pair: true },
        { src: "images/livelo-campaigns/ad-smartphones.webp", label: "Paid social ad: smartphones", ratio: "1200/628", pair: true },
        { src: "images/livelo-campaigns/ad-tech.webp", label: "Paid social ad: tech", ratio: "1200/628", pair: true },
        { src: "images/livelo-campaigns/ad-kitchen.webp", label: "Paid social ad: kitchen", ratio: "1200/628", pair: true },
        { src: "images/livelo-campaigns/ad-sports.webp", label: "Paid social ad: sports", ratio: "1200/628", pair: true },
        { src: "images/livelo-campaigns/ad-fashion.webp", label: "Paid social ad: fashion", ratio: "1200/628" }
      ]
    },
    {
      slug: "alelo-loyalty", name: "Alelo B2B Loyalty Program", company: "Insidelink for Alelo", year: "2020", category: "Product design",
      thumb: { src: "images/alelo-loyalty/thumb.webp", label: "Alelo Recompensas account" },
      description: "Alelo is a Brazilian financial services company handling benefits, incentives and corporate expenses, with cards for meals, groceries, mobility, culture and more. I designed the concept for their B2B loyalty program, letting corporate clients earn and redeem rewards while discovering products suited to their needs. My goal was to make a finance tool feel rewarding, with a clear points balance, a wish list and a little celebration in every redemption.",
      stats: [],
      tags: ["UI design", "Concept design", "Web app"],
      images: [
        { src: "images/alelo-loyalty/home.webp", label: "Home: trade points for Alelo products or partner benefits", ratio: "1229/2576", narrow: true },
        { src: "images/alelo-loyalty/my-account.webp", label: "My account: points balance, history and wish list", ratio: "1440/1576" },
        { src: "images/alelo-loyalty/redeem-product.webp", label: "Redeeming points for a product, customized for the company", ratio: "1440/1641" }
      ]
    },
    {
      slug: "livelo-social", name: "Livelo Social", company: "Livelo", year: "2017–19", category: "Marketing",
      thumb: { src: "images/livelo-social/thumb.webp", label: "Deck Social Dezembro 2018" },
      description: "For over a year, between agency partners, I ran Livelo's social channels end to end: the content strategy, monthly editorial calendars with goals and KPIs, the copy and every post's design, including animated pieces.",
      stats: [],
      tags: ["Social media design", "Copywriting", "Motion"],
      images: [
        { src: "images/livelo-social/deck-cover.webp", label: "Monthly social deck, December 2018", ratio: "2000/1125" },
        { src: "images/livelo-social/deck-calendar.webp", label: "Editorial calendar for Facebook and Instagram, with goals and KPIs", ratio: "2000/1125" },
        { src: "images/livelo-social/deck-samba.webp", label: "Post concept with idea and copy: Dia do Samba", ratio: "2000/1125" },
        { src: "images/livelo-social/typing-square.mp4", poster: "images/livelo-social/typing-square.jpg", label: "Animated post: Livelo typing intro", ratio: "1/1", pair: true },
        { src: "images/livelo-social/travel.mp4", poster: "images/livelo-social/travel.jpg", label: "Animated post: travel", ratio: "1/1", pair: true },
        { src: "images/livelo-social/typing-wide.mp4", poster: "images/livelo-social/typing-wide.jpg", label: "Animated post: typing intro, link format", ratio: "1200/628", pair: true },
        { src: "images/livelo-social/products-wide.mp4", poster: "images/livelo-social/products-wide.jpg", label: "Animated post: product selection, link format", ratio: "1200/628", pair: true },
        { src: "images/livelo-social/products-square.mp4", poster: "images/livelo-social/products-square.jpg", label: "Animated post: product selection", ratio: "1/1", pair: true },
        { src: "images/livelo-social/os-da-top.mp4", poster: "images/livelo-social/os-da-top.jpg", label: "Animated post: Os da Top Livelo", ratio: "1/1", pair: true },
        { src: "images/livelo-social/sportsday.mp4", poster: "images/livelo-social/sportsday.jpg", label: "Animated post: Dia do Esportista", ratio: "1/1", pair: true },
        { src: "images/livelo-social/kindle.webp", label: "Post: Kindle reward", ratio: "1/1", pair: true }
      ]
    },
    {
      slug: "google-analytics-connector", name: "Google Analytics connector", company: "Funnel", year: "2022", category: "Product design",
      thumb: { src: "images/ga-connector/thumb.webp", label: "Connect Google Analytics: choose a report type" },
      description: "My first project at Funnel, on a design team less than 6 months old. Google Analytics was one of our top 10 connectors, and customers kept picking the wrong settings, then wondering why their data didn't match. I moved the flow inside the app, made the steps visible and let users compare report types at a glance, turning a confusing setup into one people could actually enjoy getting right.",
      stats: [
        { n: "4.5/5", label: "user rating in tests" },
        { n: "−30%", label: "data-mismatch support tickets" },
        { n: "All", label: "connectors now use the new flow" }
      ],
      tags: ["UX design", "Flow design", "Usability testing"],
      images: [
        { src: "images/ga-connector/before-default.webp", label: "Before: one dropdown and a hidden list of defaults", caption: "Before the redesign: one dropdown and a hidden list of defaults", ratio: "1230/570" },
        { src: "images/ga-connector/after-default.webp", label: "After: visible steps, and report types you can compare at a glance", caption: "After: visible steps, and report types you can compare at a glance", ratio: "1440/1024" },
        { src: "images/ga-connector/before-manual.webp", label: "Before: manual setup", caption: "Before: manual setup, one long list", ratio: "1440/2525", pair: true },
        { src: "images/ga-connector/after-manual.webp", label: "After: manual setup, with selected fields counted per group", caption: "After: manual setup, with selected fields counted per group", ratio: "1300/2576", pair: true }
      ]
    },
    {
      slug: "livelo-crm", name: "Livelo CRM", company: "Dextra for Livelo", year: "2016–17", category: "Marketing",
      thumb: { src: "images/livelo-crm/thumb.webp", label: "Clube Livelo" },
      description: "Livelo is Brazil's biggest loyalty program. I designed its communication journeys across email, SMS and push for 6 card tiers from 2 banks, covering expiring points, new points, point balances, travel, shopping and experiences, plus seasonal moments like Black Friday and Christmas. All in, I designed and crafted over 500 emails, SMS and push notifications. Once the structure was set and running, I moved on to the next challenge: paid ads and social.",
      stats: [
        { n: "3M+", label: "customers activated" },
        { n: "10×", label: "the daily email goal: 10 a day, not 1" },
        { n: "6", label: "card tiers across 2 banks" }
      ],
      tags: ["Email design", "Journey mapping", "SMS · Push"],
      images: [
        { src: "images/livelo-crm/clube-livelo.webp", label: "Clube Livelo key visual", ratio: "1/1" },
        { src: "images/livelo-crm/email-points-expiring.webp", label: "Email: points about to expire", ratio: "600/1689", pair: true },
        { src: "images/livelo-crm/email-clube-livelo.webp", label: "Email: Clube Livelo subscription offer", ratio: "600/1209", pair: true },
        { src: "images/livelo-crm/email-childrens-day.webp", label: "Email: Children's Day seasonal campaign", ratio: "600/2178", narrow: true }
      ]
    },
    {
      slug: "alelo-design-system", name: "Alelo Design System", company: "Insidelink for Alelo", year: "2020–21", category: "Design systems",
      thumb: { src: "images/alelo-design-system/thumb.webp", label: "Alelo components" },
      description: "I led the creation of Alelo's Figma design system: 15+ libraries audited and merged into around 500 shared components, for 10 products and 12 designers, in the middle of a rebrand. I used atomic design principles to keep the structure scalable and consistent, so 12 designers could spend less time rebuilding buttons and more time on craft.",
      stats: [
        { n: "~500", label: "shared components" },
        { n: "15+", label: "libraries audited and merged" },
        { n: "10", label: "products · 12 designers" }
      ],
      tags: ["Design systems", "Atomic design", "Figma"],
      images: [
        { src: "images/alelo-design-system/components.webp", label: "Components: cards, alerts, inputs, tabs, pagination and steppers", ratio: "1920/1080" },
        { src: "images/alelo-design-system/color-scheme.webp", label: "Color scheme: primaries, secondaries, neutrals, status and product colors", ratio: "1532/945" },
        { src: "images/alelo-design-system/brand-icons.webp", label: "Brand icons for illustrating the customer journey", ratio: "876/951", pair: true },
        { src: "images/alelo-design-system/interface-icons.webp", label: "Interface icons at 32, 24 and 16 px", ratio: "911/952", pair: true }
      ]
    }
  ],

  // ---------- ABOUT ----------
  about: {
    photo: "images/about/me.webp?v=20261213153901",
    video: "",          // e.g. "images/about/me.mp4"
    videoPoster: "",    // e.g. "images/about/me.jpg"
    why: "I started designing before I knew the word for it. At 14, working in the same restaurant kitchen as my mom, I refused to just throw lettuce in a bowl. Every container was a canvas, and I loved watching people smile at their salads. Years later, a scholarship to study advertising showed me that what I loved was bigger than visuals: crafting a message that makes people feel something and see the world a little differently. That's still why I design.",
    facts: ["From Brazil, based in Stockholm", "Portuguese and English", "BA in Advertising and Marketing", "12 years in design"],
    tools: ["Figma", "Claude Design", "Cursor", "Adobe Creative Suite", "Miro"],
    howTitle: "How I work now",
    how: [
      "These days I anchor my designs in real customer data. I dig into product analytics, sit in on customer calls and run workshops that get PMs, engineers and stakeholders dreaming in the same direction.",
      "I've spent most of my career in startups and scale-ups, where things move fast and designers own a lot. So I make ideas real, fast. I prototype in Figma, Claude Design and Cursor, often in code, because a prototype people can click ends debates faster than any slide. I care about the craft of every screen and the small moments that make people smile, and I build the systems that let a team keep that quality."
    ],
    hardSkills: [["Discovery and research", 7], ["Interaction design", 8], ["UI and visual design", 9], ["Design systems", 7], ["Prototyping (AI and code)", 10], ["Data-informed design", 10], ["Workshop facilitation", 10], ["Brand, illustration and motion", 8]],
    softSkills: [["Communication and storytelling", 9], ["Cross-functional collaboration", 8], ["Comfort with ambiguity", 7], ["Empathy and listening", 8], ["Stakeholder management", 9], ["Curiosity", 10], ["Ownership", 10], ["Mentoring", 10]],
    timelineTitle: "From a farm in Brazil to the blue line",
    timeline: [
      { year: "1994", title: "Born on a farm", text: "In rural southern Brazil." },
      { year: "1995", title: "A brave move", text: "My parents left everything behind for Pedreira, a small city in the São Paulo countryside, to give my siblings and me a better life." },
      { year: "2000s", title: "Teachers who believed in me", text: "Brazil's public schools had their shortcomings, but I was lucky to meet teachers who believed in me and pushed me to be my best." },
      { year: "2009", title: "First job, at 14", text: "At the restaurant where my mom worked, I prepared the 8 salads for the buffet and turned each one into a tiny painting." },
      { year: "2011", title: "Monday to Monday", text: "A souvenir shop selling candles, dolls and decorations made in Pedreira, seven days a week." },
      { year: "2012", title: "The turning point", text: "A full scholarship to PUC Campinas, one of Brazil's best universities." },
      { year: "2012–13", title: "Working and studying", text: "Full time in my hometown, evening classes in another city, and some of the highest grades in my class." },
      { year: "2014", title: "My first design job", text: "Intern at Impacto, a small local agency. Promoted to junior designer in three months." },
      { year: "2015", title: "A bigger city", text: "Joined Dextra in Campinas and got promoted again within months. They said I never acted like an intern." },
      { year: "2016", title: "One week that changed everything", text: "A one-week project for Livelo turned into months. “There's no way you're leaving us.”" },
      { year: "2017", title: "Brazil's biggest loyalty program", text: "Moved to Barueri, joined Livelo and built its in-house creative team. Campaigns seen across the whole country." },
      { year: "2019", title: "Moving to Sweden, for love", text: "From Barueri to Stockholm." },
      { year: "2020", title: "Working for Brazil from Stockholm", text: "A former colleague brought me into the Alelo project, fully remote." },
      { year: "2021", title: "Choosing Sweden for real", text: "If I was going to live this far from home, I'd be all in. Funnel found me on LinkedIn, and I joined in November." },
      { year: "2022–now", title: "Building a design culture", text: "One of Funnel's first designers. Through new teams, strategies and restructures, still here, still building." },
      { year: "Now", title: "Still a little happy on the blue line", text: "Seven years in, and Stockholm being a bunch of islands still feels like magic." }
    ]
  }
};
