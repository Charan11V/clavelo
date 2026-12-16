/**
 * Site copy and configuration.
 *
 * Edit the words here. To embed a scheduler, set NEXT_PUBLIC_CALENDLY_URL.
 * The booking form opens a mailto draft to hello@clavelo.net (static hosting).
 */

export const site = {
  name: "Clavelo",
  email: "hello@clavelo.net",
  tagline: "Clarity + Velocity",
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "X", href: "" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Clavelo", href: "#why-clavelo" },
  { label: "FAQ", href: "#faq" },
] as const;

export const cta = {
  label: "Book a Free Call",
  href: "#book",
} as const;

export const hero = {
  eyebrow: "Clarity + Velocity",
  lines: [
    { text: "Build fast.", accent: false },
    { text: "Test sooner.", accent: false },
    { text: "Scale on proof.", accent: true },
  ],
  sub: "Clavelo helps early-stage startups ship lean products and test them with real buyers, so you get market clarity before the budget gets serious.",
  trust:
    "For early-stage startups that need speed, clarity, and proof before scaling.",
  secondaryCta: "See How It Works",
  secondaryHref: "#how-it-works",
} as const;

export const clarityPath = [
  { title: "Idea", detail: "Frame the bet", tag: "Scope" },
  { title: "Build", detail: "Ship the lean version", tag: "Make" },
  { title: "Launch", detail: "Put it in market", tag: "Live" },
  { title: "Test", detail: "See what users do", tag: "Signal" },
  { title: "Learn", detail: "Read what comes back", tag: "Insight" },
  { title: "Scale", detail: "Move with proof", tag: "Decide" },
] as const;

export const heroMetrics = [
  { value: "Weeks", label: "to a live test" },
  { value: "Real buyers", label: "in the first pass" },
  { value: "A decision", label: "build, shift, or stop" },
] as const;

export const positioning = {
  index: "01",
  eyebrow: "What we do",
  title: "Stop overbuilding. Start learning from the market.",
  body: "Clavelo helps early-stage startups avoid overbuilding. We rapidly ship lean digital products and test them in market, so founders get real signals before making bigger bets.",
  pillars: [
    {
      key: "build",
      title: "Build",
      body: "The smallest product that can go live and teach you something. Scoped to the question you need answered.",
      items: [
        "Prototypes",
        "MVPs",
        "Small web apps",
        "Portals",
        "Internal tools",
        "Websites",
      ],
    },
    {
      key: "validate",
      title: "Learn",
      body: "The launch is built to answer a question. You see what people actually do with the product, then decide whether it deserves a bigger bet.",
      items: [
        "Early user feedback",
        "Usage you can read",
        "One question the launch answers",
        "A simple feedback loop",
        "What to measure",
        "A call on the next build",
      ],
    },
  ],
} as const;

export const comparison = {
  index: "02",
  eyebrow: "Why this matters",
  title: "Clarity is cheaper before you scale.",
  body: "Founders lose months to oversized scopes, then discover demand was never tested. The cost is the budget, and the decision you still cannot make.",
  problems: [
    "Building for too long before anyone outside the team responds",
    "Hiring for a large build before the offer is proven",
    "Spending the runway before real market feedback",
    "No fast way to test whether demand is real",
    "Little clarity on what is actually worth scaling",
  ],
  traditional: {
    title: "The usual path",
    items: [
      "Big builds before the market has weighed in",
      "Timelines measured in quarters",
      "Decisions led by internal assumptions",
      "Experiments that cost as much as a launch",
      "Clarity that shows up after the budget is gone",
    ],
  },
  clavelo: {
    title: "The Clavelo path",
    items: [
      "Lean builds scoped to a real question",
      "Launches measured in weeks",
      "Market signal before the next bet",
      "Iteration that stays cheap enough to repeat",
      "A clearer call on what to scale, change, or stop",
    ],
  },
  close: "A smaller first bet. A sharper second one.",
} as const;

export const workflow = {
  index: "03",
  eyebrow: "How it works",
  title: "From idea to a decision, in five moves.",
  body: "Every engagement is built to answer something specific. We keep the loop short so you can act while the learning is still fresh.",
  steps: [
    {
      title: "Scope the idea",
      body: "We get clear on the startup, the goal, the audience, and the question that actually needs an answer.",
    },
    {
      title: "Build the lean version",
      body: "We design and ship the prototype, MVP, website, portal, or tool required to go live. Nothing extra.",
    },
    {
      title: "Put it in front of users",
      body: "Launch the lean version and give the right people a way to try it. The point is use and feedback.",
    },
    {
      title: "Collect real signals",
      body: "We read response, traction, and patterns. What people do matters more than what the team hoped.",
    },
    {
      title: "Decide the next move",
      body: "Improve, scale, reposition, or stop. You leave with a recommendation you can defend.",
    },
  ],
  link: "Talk through your idea",
} as const;

export const services = {
  index: "04",
  eyebrow: "Services",
  title: "Build it lean. Test it properly.",
  body: "We ship the lean version and a way to learn from it, so the thing you build is the thing that teaches you.",
  categories: [
    {
      title: "Rapid Product Builds",
      body: "The version that can face a user. Designed and built to launch, without a six-month roadmap standing in front of an untested idea.",
      items: [
        { name: "MVPs", detail: "The smallest product that can face a real user." },
        { name: "Prototypes", detail: "Interactive enough to test the core idea." },
        { name: "Startup websites", detail: "A clear home for the offer and the story." },
        { name: "Internal tools", detail: "Replace the spreadsheet that is slowing the team down." },
        { name: "Client portals", detail: "A simple place for customers to see, act, or pay." },
        { name: "Lightweight web apps", detail: "Focused software. A product, not a platform." },
        { name: "Landing pages", detail: "Built to test a market, then improve from the response." },
      ],
    },
    {
      title: "Learn from the launch",
      body: "Every build includes a way to see whether people use it and where they get stuck. You leave with a read on the idea.",
      items: [
        { name: "Feedback capture", detail: "A simple place for early users to say what worked." },
        { name: "Usage you can read", detail: "Enough visibility to see what people actually do." },
        { name: "One clear question", detail: "The launch is scoped to answer something specific." },
        { name: "Success, defined early", detail: "Agree what a useful result looks like before you ship." },
        { name: "Patterns from use", detail: "What repeats, what drops off, and what it implies." },
        { name: "Next-step recommendation", detail: "Improve, narrow, or stop, with a reason." },
      ],
    },
  ],
  sprint: {
    kicker: "Packaged engagement",
    title: "Founder Clarity Sprint",
    body: "A short, focused engagement for when the idea is alive and the next move is not. We decide what to build first, what the launch should teach you, and how you will know.",
    outcomes: [
      "What to build first, and what to leave out",
      "Who the first version is for",
      "What a useful result looks like",
      "The fastest path to a decision you can act on",
    ],
  },
} as const;

export const audience = {
  index: "05",
  eyebrow: "Who it is for",
  title: "Early teams that want proof before a bigger bet.",
  body: "Clavelo is built for founders who would rather learn from the market this month than defend a large plan next quarter.",
  fits: [
    {
      title: "Early-stage startups",
      body: "Pre-seed and seed teams that need momentum without a heavy build.",
    },
    {
      title: "Founders validating an idea",
      body: "You have a sharp thesis and need evidence before you commit.",
    },
    {
      title: "Teams that need an MVP",
      body: "Something real in market, without hiring a full product org first.",
    },
    {
      title: "New product or market bets",
      body: "An existing company testing a wedge before it becomes a program.",
    },
    {
      title: "Founders testing before scale",
      body: "You want to know what is working before the spend goes up.",
    },
    {
      title: "Lean teams seeking clarity",
      body: "Small groups that need a partner who can ship and test with them.",
    },
  ],
} as const;

export const why = {
  index: "06",
  eyebrow: "Why Clavelo",
  title: "Speed, with a point of view.",
  body: "We help you move from idea to evidence faster. The work is practical: a lean build, a real test, and a next decision you can stand behind.",
  benefits: [
    {
      title: "Speed without chaos",
      body: "Tight scopes and a clear sequence, so fast does not turn into a pile of half-finished work.",
    },
    {
      title: "Clarity before scale",
      body: "The first build exists to produce a decision you can trust.",
    },
    {
      title: "A build that can teach you",
      body: "The product and the way you learn from it ship together.",
    },
    {
      title: "Lean on purpose",
      body: "We cut anything that does not answer the question. Smaller is a strategy.",
    },
    {
      title: "Practical startup thinking",
      body: "Audience, offer, and signal come before architecture debates.",
    },
    {
      title: "Less wasted effort",
      body: "The next dollar gets spent with evidence, instead of another assumption.",
    },
  ],
} as const;

export const useCases = {
  index: "07",
  eyebrow: "Use cases",
  title: "Where a lean build and a real test change the plan.",
  items: [
    {
      title: "Test a startup idea",
      body: "Build a lean landing page or MVP, put it in front of the people it is for, and learn from what they actually do.",
    },
    {
      title: "Try a new offer",
      body: "Ship a focused page or product slice and see whether the right users show up, try it, and come back.",
    },
    {
      title: "Launch without overbuilding",
      body: "Put only the essential product layer in front of users, and learn before the next round of investment.",
    },
    {
      title: "Speed up internal workflows",
      body: "Build a lightweight portal or tool now, instead of waiting on a large software project.",
    },
  ],
} as const;

export const ctaBand = {
  title: "Build less blindly. Learn faster.",
  body: "Book a free call to discuss what you are building, what you need to test, and the fastest path to real market clarity.",
  note: "No pressure. Just a focused conversation around what to build, what to test, and how to move faster.",
} as const;

export const booking = {
  index: "08",
  eyebrow: "Start here",
  title: "Book a Free Call",
  body: "Tell us what you are working on. The first conversation is free, direct, and useful even if we never work together.",
  note: "Free exploratory call. We’ll discuss your product, what needs to be built, and the fastest way to test it.",
  includes: [
    "What you are building, and for whom",
    "What needs a test before you spend more",
    "What the first version needs to teach you",
  ],
  form: {
    name: "Name",
    email: "Email",
    company: "Company site",
    intent: "What are you trying to build or test?",
    time: "Preferred time",
    submit: "Book a Free Call",
    optional: "Optional",
    companyPlaceholder: "https://yoursite.com",
    timePlaceholder: "Tuesday afternoons, or early next week",
    intentPlaceholder: "The idea, who it is for, and what you need to learn.",
    privacy: "Opens an email draft to hello@clavelo.net. You send it from your inbox.",
    writeInstead: "Prefer to write instead?",
    showForm: "Use the form",
    hideSchedulerNote: "Or pick a time above.",
  },
  success: {
    eyebrow: "Draft ready",
    endpoint: "Your email app should open a message to hello@clavelo.net. Send it, and we will reply to set the call. If nothing opened, email",
    failure: "That did not open. Email us directly and we will set up the call.",
  },
} as const;

export const faqs = [
  {
    question: "What kind of startups do you work with?",
    answer:
      "Early-stage teams, usually pre-seed through the first real push into market. Typical work is a founder validating a product, testing a wedge, or replacing a slow internal build with something lean enough to learn from.",
  },
  {
    question: "Do you only build MVPs?",
    answer:
      "No. MVPs are one format. We also build prototypes, startup sites, landing pages, client portals, internal tools, and small web apps. The constant is scope: enough to go live and learn.",
  },
  {
    question: "Can you help us learn before a full build?",
    answer:
      "Yes. Often the right first step is a sharp page or a small prototype people can use. If the response is weak, you have not spent a quarter building the wrong thing.",
  },
  {
    question: "What if I only need a landing page or small prototype?",
    answer:
      "That is a common start. If a page or prototype is enough to put the idea in front of real people, we scope it that way and pair it with a way to collect response.",
  },
  {
    question: "How do we know if the launch worked?",
    answer:
      "We agree on the question before we build, then ship something people can use, with a simple way to see feedback and behavior. From that, you decide whether to improve, narrow, or stop.",
  },
  {
    question: "How fast can a project start?",
    answer:
      "Most work starts within one to two weeks of a scoped yes. Speed depends on how clear the audience and the question are. The free call is where we find that out.",
  },
  {
    question: "What happens in the free call?",
    answer:
      "A focused conversation. We talk through what you are building, who it is for, and what the first version needs to teach you. If we are not the right fit, we will say so.",
  },
  {
    question: "Do you work with non-technical founders?",
    answer:
      "Yes. You do not need to spec a stack or manage a build. We turn the idea into a lean scope, ship it, and help you read what the market sends back.",
  },
] as const;

export const footer = {
  statement:
    "Clavelo helps startups build faster, test earlier, and scale with more clarity.",
} as const;
