/**
 * Blog / article posts, newest first. The list page, the post page and the
 * build-time SEO script (scripts/seo-pages.mjs) all read from here; add a new
 * object at the top of the array to publish another one. No asset imports in
 * this file, so plain Node can load it: images are named by key and resolved
 * through blogImages.js.
 *
 * `blocks` is the article body (after the intro). Block types:
 *   { type: "p",     text }                                paragraph
 *   { type: "h2" | "h3", text }                            heading (feeds the table of contents)
 *   { type: "ul" | "ol", items: [text, ...] }              list
 *   { type: "table", head: [..], rows: [[..]] }            table
 *   { type: "img",   imageKey, file, alt, caption }        figure
 *   { type: "cta",   text, label, to }                     call-out with a button
 *   { type: "faq",   items: [{ q, a }] }                   question / answer list
 * Any text string may contain inline links written as [label](/path) and
 * **bold**.
 */

// Link targets. The article was written against these pillar pages:
//   /services/web-applications, /services/ecommerce-development,
//   /services/cms-headless-development, /services/workflow-automation,
//   /services/ai-agents, /services/performance-seo,
//   /services/voice-ai-agents, /pricing
// None of those exist on the live site yet (Services is a single page with
// tabs, and there is no pricing page), so each link falls back to the closest
// live page. When a pillar page ships, change its entry here and every link in
// the article follows.
export const LINKS = {
  webApplications: "/services", // wanted: /services/web-applications
  ecommerce: "/services", // wanted: /services/ecommerce-development
  headlessCms: "/services", // wanted: /services/cms-headless-development
  pricing: "/contact", // wanted: /pricing
  audit: "/contact",
  workflowAutomation: "/services", // wanted: /services/workflow-automation
  aiAgents: "/services", // wanted: /services/ai-agents
  portfolio: "/portfolio",
  performanceSeo: "/services", // wanted: /services/performance-seo
  voiceAgents: "/services", // wanted: /services/voice-ai-agents
  websiteDevelopment: "/blog/website-development-services-whats-included-2026-pricing", // wanted: /services/website-development
  integrations: "/services", // wanted: /services/api-integrations
  estimate: "/contact",
  aiAutomationCompany: "/blog/ai-automation-company-what-they-do-cost-how-to-vet-one",
  hireWebDeveloper: "/blog/hire-a-web-developer-costs-models-how-to-vet-one",
};

const L = LINKS;

export const BLOG_POSTS = [
  {
    slug: "hire-an-ai-automation-agency-costs-how-to-choose",
    title: "Hire an AI Automation Agency: Costs & How to Choose",
    seoTitle: "Hire an AI Automation Agency: Cost & How to Choose | Nexoryn",
    metaDescription:
      "What an AI automation agency does, what it costs ($200–$10,000+), and a 1–5 scorecard to compare agencies before you sign.",
    category: "AI Automation",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    readMinutes: 9,
    excerpt:
      "What an AI automation agency does, what engagements cost, the red flags to watch for, and a scoring framework you can run against any agency, including us.",
    image: "agency-thumbnail",
    imageAlt: "Hire an AI Automation Agency: Costs & How to Choose, Nexoryn blog thumbnail.",
    ogImage: "/blog/images/hire-an-ai-automation-agency-thumbnail.png",
    author: {
      name: "Waseem",
      title: "Co-Founder",
      url: "https://www.linkedin.com/in/waseem-farooq-758a74251/",
    },
    byline:
      "Written by the Nexoryn team that scopes and builds these projects, not a content writer summarizing other agencies' pages.",
    intro:
      "If you're ready to hire an AI automation agency, here's the direct answer: it's a company that builds systems connecting AI models with your existing tools to handle work that currently takes people hours, and most engagements start with a scoping conversation, often free or low-cost, before any pricing is finalized.",
    blocks: [
      {
        type: "p",
        text: "This guide is for a company that's past \"should we automate this\" and into \"who do we actually hire.\" We'll cover what these agencies do, what they cost, the red flags to watch for, and a scoring framework you can apply to any agency, including us. Nexoryn is one of the options this guide describes, and we say so plainly, including where we're not the right fit.",
      },

      { type: "h2", text: "What Does an AI Automation Agency Actually Do?" },
      {
        type: "p",
        text: "An AI automation agency designs and builds systems that combine AI models with your existing business tools, so work that used to need a person gets handled automatically, and correctly.",
      },
      {
        type: "p",
        text: "That's different from \"just using ChatGPT.\" A chatbot pasted into a sales call isn't automation. A system that reads an inbound lead, checks it against your CRM, drafts a response, and routes it to the right person is.",
      },
      { type: "p", text: "Core services typically include:" },
      {
        type: "ul",
        items: [
          "**Workflow automation:** connecting tools like your CRM, email, and spreadsheets so data moves between them without manual entry.",
          "**Conversational AI and chatbots:** for customer support, sales qualification, or internal help-desk work, with human handoff when something needs a real person.",
          "**Voice AI agents:** an AI that answers phone calls, qualifies the caller, and books appointments directly into your calendar.",
          "**Custom AI agent development:** bespoke agents or multi-agent systems that read, reason, and act on your own data.",
          "**Integrations:** making sure the above actually talks to the software you already run.",
        ],
      },
      {
        type: "p",
        text: `Read more about [what an AI automation company actually does](${L.aiAutomationCompany}), and see how we approach [workflow automation](${L.workflowAutomation}), [voice AI agents](${L.voiceAgents}), and [AI agents and LLM workflows](${L.aiAgents}) on our services page.`,
      },

      { type: "h2", text: "How Much Does It Cost to Hire an AI Automation Agency?" },
      {
        type: "p",
        text: "Most AI automation engagements involve an initial scoping call (often free to low-cost), a starter project in the low hundreds to low thousands, and a fuller build running from around $1,000 to $10,000+ depending on complexity.",
      },
      {
        type: "table",
        head: ["Engagement type", "Typical cost", "What it covers"],
        rows: [
          ["Initial scoping call", "Free–$500", "Understanding your workflows, confirming what's worth automating"],
          ["Starter / pilot workflow", "$200–$1,500", "A single automated workflow or a basic chatbot, built and tested"],
          ["Fuller implementation", "$1,000–$10,000+", "Multiple workflows, a voice agent, or a custom multi-agent build"],
          ["Ongoing maintenance/retainer", "$50–$300/month", "Monitoring, bug fixes, and small changes after launch"],
        ],
      },
      {
        type: "img",
        imageKey: "agency-cost-table",
        width: 1200,
        height: 675,
        file: "hire-an-ai-automation-agency-cost-table",
        alt: "Table of AI automation agency costs by engagement type.",
        caption: "Typical AI automation agency costs by engagement type.",
      },
      {
        type: "p",
        text: "Beyond the build itself, expect a separate, ongoing cost most quotes leave out: the third-party tools the automation runs on. Workflow platforms, AI usage, and voice-call handling are typically billed directly to you by the provider, not the agency, and usually add up to a modest monthly amount on top of the build cost. Ask any agency to name this upfront, not after you've signed.",
      },
      {
        type: "p",
        text: `See [our project-based pricing](${L.pricing}) for how we scope and quote this.`,
      },
      {
        type: "p",
        text: "A quote that only shows a build price, with nothing for ongoing running costs or what happens after launch, isn't a complete quote. Ask what's missing before you compare it to anyone else's.",
      },

      { type: "h2", text: "AI Automation Agency vs. RPA Vendor vs. In-House vs. SaaS Tool" },
      { type: "p", text: "Not every automation need calls for the same kind of help." },
      {
        type: "table",
        head: ["Approach", "Best for", "Typical cost", "Real risk"],
        rows: [
          [
            "AI automation agency",
            "Custom workflows involving judgment, unstructured data, or multiple systems",
            "Project-based, scoped per engagement",
            "Higher upfront cost than a tool subscription",
          ],
          [
            "RPA vendor",
            "Simple, repetitive, rule-based tasks with no real decision-making",
            "Often licensing + setup fee",
            "Breaks when the underlying process changes even slightly",
          ],
          [
            "In-house team",
            "Ongoing, high-volume automation needs across the business",
            "Salary + benefits, ongoing",
            "Slow to hire, expensive to maintain a specialized skill set",
          ],
          [
            "SaaS automation tool",
            "A single, well-defined workflow a non-technical person can configure",
            "Subscription, usually low",
            "Hits a wall fast once logic gets more complex than the tool allows",
          ],
        ],
      },
      {
        type: "img",
        imageKey: "agency-comparison",
        width: 1200,
        height: 675,
        file: "hire-an-ai-automation-agency-comparison",
        alt: "Comparison table of AI automation agency, RPA vendor, in-house team, and SaaS tool options.",
        caption: "Four ways to automate, and the real risk of each.",
      },
      {
        type: "p",
        text: "RPA (Robotic Process Automation) automates clicks by following a fixed script. An AI automation agency builds systems that also reason over messy, unstructured input. The difference matters the moment your process involves a judgment call, not just a repeated click.",
      },

      { type: "h2", text: "When Should You Hire an Agency, and When Shouldn't You?" },
      {
        type: "p",
        text: "An agency is overkill for a single, simple workflow a no-code tool can handle on its own. Don't hire anyone for a basic email-to-spreadsheet sync.",
      },
      { type: "p", text: "An agency is the right call when:" },
      {
        type: "ul",
        items: [
          "Multiple systems need to talk to each other and none of them were built to.",
          "The workflow involves judgment, not just repetition: reading an email and deciding what to do next, not just forwarding it.",
          "You need something maintained and iterated on, not a one-time setup.",
          "You don't have in-house engineering capacity to build and support it yourself.",
        ],
      },
      {
        type: "p",
        text: "Here's a quick test: if you can describe the workflow in one sentence with no \"and if this happens, then...\" branches, a SaaS tool will probably handle it. The moment your description needs three or more conditional branches, you're likely looking at agency territory.",
      },
      {
        type: "p",
        text: "If you already have an engineer who knows your stack and has time to spare, building in-house might be the cheaper option. Just be honest about whether \"time to spare\" is real or aspirational.",
      },

      { type: "h2", text: "Red Flags to Watch For Before You Sign" },
      {
        type: "ul",
        items: [
          "**No discovery step offered.** An agency that jumps straight to a full quote without understanding your workflows first is guessing at scope.",
          "**Vague case studies with no specific numbers.** \"We helped a client save time\" tells you nothing. Ask for the actual metric.",
          "**No maintenance plan mentioned.** Automation breaks when your tools update or your process changes, so ask who fixes it and what that costs.",
          "**Heavy lock-in to one platform.** If everything is built inside a single no-code tool with no way to move off it, you're dependent on that tool's pricing and uptime forever.",
          "**No clear answer on who owns what's built.** Confirm in writing that you own every account, file, and system once the engagement ends.",
          "**Pushes a technology before understanding your problem.** An agency that recommends a specific AI model or platform before asking what you're trying to solve is selling, not solving.",
        ],
      },
      {
        type: "img",
        imageKey: "agency-red-flags",
        width: 1200,
        height: 675,
        file: "hire-an-ai-automation-agency-red-flags",
        alt: "Checklist of red flags to watch for before hiring an AI automation agency.",
        caption: "Six red flags to check for before you sign.",
      },
      {
        type: "p",
        text: `If an agency can't clearly explain how they'd handle something going wrong after launch, that's the answer to whether you should hire them. To see how we work in practice, [see our work](${L.portfolio}).`,
      },

      { type: "h2", text: "How to Evaluate and Choose the Right Agency" },
      {
        type: "p",
        text: "Here's a scoring framework you can run against any agency, including us. Rate each 1–5:",
      },
      {
        type: "ol",
        items: [
          "**Discovery process:** do they map your workflows before quoting, or quote blind?",
          "**Case study specificity:** do they name real metrics, or just describe outcomes vaguely?",
          "**Technical range:** can they build custom logic, or only configure existing no-code tools?",
          "**Pricing transparency:** do they name running costs and maintenance terms unprompted, or only the build price?",
          "**Ownership clarity:** do you own what gets built, in writing, from day one?",
          "**Communication during the sales process:** do they explain trade-offs, or only say yes to everything you ask for?",
        ],
      },
      {
        type: "img",
        imageKey: "agency-scorecard",
        width: 1200,
        height: 675,
        file: "hire-an-ai-automation-agency-scorecard",
        alt: "Evaluation scorecard for choosing an AI automation agency.",
        caption: "Score any agency from 1 to 5 on each of these six points.",
      },
      {
        type: "p",
        text: "A score below 4 on any of these is worth a direct follow-up question before you sign anything. This isn't a framework designed to make us look good, so run it against us the same way you'd run it against anyone else.",
      },
      {
        type: "p",
        text: `If you want a second opinion applying this scorecard to a real project you're evaluating, [we're happy to walk through it with you](${L.estimate}).`,
      },

      { type: "h2", text: "Don't Separate Automation From Your Website" },
      {
        type: "p",
        text: "Here's what most hiring guides skip entirely: automation usually starts with something on your website, such as a form, a landing page, or a chat widget. If that intake point doesn't work well, the automation behind it has nothing good to act on.",
      },
      {
        type: "p",
        text: "Picture two outcomes from the same automation project. In one, a lead fills out a form, the data is messy or incomplete, and the automation downstream has to guess at what to do with it. In the other, the form is built to capture exactly what the workflow needs, and every submission flows cleanly into the system built to act on it. Same automation budget, very different result.",
      },
      {
        type: "img",
        imageKey: "agency-intake-point",
        width: 1200,
        height: 675,
        file: "hire-an-ai-automation-agency-intake-point",
        alt: "Comparison of automation with no working intake point versus automation connected to a functioning website.",
        caption: "Automation is only as good as the intake point feeding it.",
      },
      {
        type: "p",
        text: `Read our guide to [hiring a web developer](${L.hireWebDeveloper}), see our [website design and development](${L.webApplications}) work, and learn about our [API and third-party integrations](${L.integrations}).`,
      },
      {
        type: "p",
        text: "Ask any agency you're evaluating: \"Can you also fix the form or page feeding this, or is that a separate hire?\" An agency that only touches the backend and never looks at the front door is solving half the problem.",
      },
      {
        type: "p",
        text: `If your automation project also needs someone who can touch the site itself, that's worth flagging before you hire anyone. [Talk to us about the whole picture, not just the backend](${L.estimate}).`,
      },

      { type: "h2", text: "Where Nexoryn Fits, and Where We Don't" },
      {
        type: "p",
        text: "Plain version: Nexoryn is a good fit if your project involves custom workflow automation, AI chatbots, voice agents, or multi-agent systems tied to a website or web application we're also building or can access, and you want fixed, project-based pricing with a clear written scope instead of an open-ended retainer.",
      },
      {
        type: "p",
        text: "The honest version of a \"good fit\" page names where it applies, not just where it's flattering. If your project matches the packages above, that's useful information on its own.",
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What does an AI automation agency do?",
            a: "It designs and builds systems that connect AI models to your existing tools (CRMs, email, forms, internal software) so tasks that need judgment, not just repetition, get handled automatically.",
          },
          {
            q: "How much does it cost to hire an AI automation agency?",
            a: "Expect a free-to-low-cost scoping call, a starter project in the low hundreds to low thousands, and a fuller build from around $1,000 to $10,000+ depending on complexity. Starting small is usually smarter than committing to a full build upfront.",
          },
          {
            q: "How is an AI automation agency different from an RPA vendor?",
            a: "RPA (Robotic Process Automation) automates rule-based, repetitive clicks with no real decision-making. An AI automation agency builds systems that also reason over messy or unstructured input, like an email or a scanned document.",
          },
          {
            q: "Should I hire an agency or build in-house?",
            a: "If you have an engineer with real spare capacity and deep knowledge of your stack, in-house can work. If the project needs dedicated focus and specialized AI experience, an agency is usually faster and less risky.",
          },
          {
            q: "How long does an AI automation project take?",
            a: "A single-workflow starter build typically takes about a week. A project with several workflows or a chatbot usually takes 2–3 weeks, and a custom multi-agent system can take 4–8 weeks depending on scope.",
          },
          {
            q: "What questions should I ask before hiring an AI automation agency?",
            a: "Ask about their discovery process, request specific metrics from past projects, confirm who owns what's built, and ask directly what happens if something breaks after launch.",
          },
          {
            q: "Does the agency need to understand my website, not just my backend tools?",
            a: `Yes, if your automation depends on a form, landing page, or chat widget. An agency that only touches backend systems and ignores the front door is solving half the problem. See our guide to [hiring a web developer](${L.hireWebDeveloper}) for the website side.`,
          },
        ],
      },

      { type: "h2", text: "The Bottom Line" },
      {
        type: "p",
        text: "Hiring an AI automation agency comes down to evaluating them against your own criteria, not their pitch. Run the scorecard in this guide against every agency you're considering, including us, and don't separate the automation decision from whether your website can actually feed it.",
      },
      {
        type: "p",
        text: "If you want to talk through your project (automation, the website behind it, or both), get a free project estimate and we'll tell you honestly whether we're the right fit.",
      },
      {
        type: "cta",
        text: "Want an honest read on whether we're the right fit?",
        label: "Get a free project estimate",
        to: L.estimate,
      },
    ],
  },
  {
    slug: "hire-a-web-developer-costs-models-how-to-vet-one",
    title: "Hire a Web Developer: Costs, Models & How to Vet One",
    seoTitle: "Hire a Web Developer: Costs & How to Vet One | Nexoryn",
    metaDescription:
      "What it costs to hire a web developer ($25–$180/hr), how freelancers, agencies and in-house hires compare, and how to vet one before you sign.",
    category: "Web Development",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
    readMinutes: 9,
    excerpt:
      "What a web developer costs, how freelancers, agencies, dedicated teams and in-house hires compare, how to vet one, and who handles automation after launch.",
    image: "hire-thumbnail",
    imageAlt: "Hire a Web Developer: Costs, Models & How to Vet One, Nexoryn blog thumbnail.",
    ogImage: "/blog/images/hire-a-web-developer-thumbnail.png",
    author: {
      name: "Waseem",
      title: "Co-Founder",
      url: "https://www.linkedin.com/in/waseem-farooq-758a74251/",
    },
    byline:
      "Written by the Nexoryn team that scopes and builds these projects, not a content writer summarizing other agencies' pages.",
    intro:
      "If you're about to hire a web developer, the two questions on your mind are probably simple: what will this cost, and how do you avoid picking the wrong person. Here's a rough answer: expect $25–$180 an hour depending on experience, or $500–$30,000+ for a full project depending on scope, and the right hiring model depends entirely on how complex your project is.",
    blocks: [
      {
        type: "p",
        text: "This guide walks through the real options (freelancer, agency, dedicated team, or in-house), what each one costs, how to vet whoever you pick, and the one question almost nobody asks before signing a contract: who handles what your site needs to do after it launches.",
      },

      { type: "h2", text: "What Does It Cost to Hire a Web Developer?" },
      {
        type: "p",
        text: "A web developer typically costs $25–$180 per hour or $500–$30,000+ per project, depending on experience level and project complexity.",
      },
      {
        type: "table",
        head: ["Experience level", "Hourly rate", "Typical project cost"],
        rows: [
          ["Junior", "$25–$50/hr", "$500–$2,500 (simple brochure site)"],
          ["Mid-level", "$50–$90/hr", "$3,000–$8,000 (custom build, CMS site)"],
          ["Senior", "$90–$180/hr", "$10,000–$30,000+ (web app, e-commerce)"],
          ["Agency", "20–40% above freelance rates", "Project-based, scoped per requirements"],
        ],
      },
      {
        type: "img",
        imageKey: "hire-rates-table",
        width: 1536,
        height: 1024,
        file: "hire-a-web-developer-rates-table",
        alt: "Table of web developer hourly rates and project costs by experience level.",
        caption: "Web developer hourly rates and project costs by experience level.",
      },
      {
        type: "p",
        text: "A few things push the price up fast: custom functionality instead of a template, a tight deadline, and anything that needs to connect to other systems, such as payment processors, CRMs, and booking tools. A simple five-page brochure site is a very different job from a web application with user accounts and a database behind it.",
      },
      {
        type: "p",
        text: "If you're working across regions, rates vary too. Developers in the US and UK typically charge more than those in Eastern Europe or South Asia for comparable work. That doesn't mean cheaper is worse. It means you need to vet harder, which we'll get to.",
      },
      {
        type: "p",
        text: `Not sure what a build should include before you compare quotes? See [what's included in website development services](${L.websiteDevelopment}).`,
      },
      {
        type: "p",
        text: "One mistake we see often: a company picks the lowest quote without asking what's excluded from it. A $500 site and a $5,000 site can look identical in a proposal. The difference shows up later, when you ask who handles revisions, hosting setup, and bugs after launch.",
      },

      { type: "h2", text: "Freelancer vs. Agency vs. Dedicated Team vs. In-House" },
      {
        type: "p",
        text: "Your project size and how much time you have to manage it should decide this, not just the price tag.",
      },
      {
        type: "table",
        head: ["Model", "Best for", "Typical cost", "Real risk"],
        rows: [
          [
            "Freelancer",
            "Small, well-defined projects; tight budgets",
            "Lowest",
            "If they get overloaded with other clients, your project stalls with no backup plan",
          ],
          [
            "Agency",
            "Multi-part projects needing design, dev, and strategy together",
            "Highest",
            "You often work through an account manager instead of the developer directly, which slows feedback",
          ],
          [
            "Dedicated team",
            "Ongoing work, products that keep evolving",
            "Mid-to-high, usually monthly",
            "Needs more project management from your side than a one-off build",
          ],
          [
            "In-house",
            "Long-term, high-volume development needs",
            "Salary + benefits, typically 25–40% above base pay",
            "Expensive to hire and hard to scale down if the workload drops",
          ],
        ],
      },
      {
        type: "img",
        imageKey: "hire-hiring-models",
        width: 1536,
        height: 1024,
        file: "hire-a-web-developer-hiring-models",
        alt: "Comparison table of freelancer, agency, dedicated team, and in-house web developer hiring models.",
        caption: "Four ways to hire a web developer, and the real risk of each.",
      },
      {
        type: "p",
        text: "The model that fits a five-page marketing site rarely fits an e-commerce platform with 200 products and a custom checkout flow. Match the model to the project, not the other way around.",
      },
      {
        type: "p",
        text: "A freelancer is genuinely the right call for a landing page or a small fix. But a project with multiple moving parts (design, build, and ongoing support) run through a single freelancer tends to stall the moment that person takes on other work, and someone new has to be brought up to speed mid-build.",
      },
      {
        type: "p",
        text: `If your project involves more than one moving part (design, build, and ongoing support), a project-based quote from a team is usually safer than piecing it together yourself. See [our project-based pricing](${L.pricing}).`,
      },
      {
        type: "cta",
        text: "Want a team to scope your project and give you one clear number?",
        label: "Get a free project estimate",
        to: L.estimate,
      },

      { type: "h2", text: "What Kind of Developer Do You Actually Need?" },
      { type: "p", text: "Not every \"web developer\" does the same job. Three types come up most often:" },
      {
        type: "ul",
        items: [
          "**Front-end developer:** builds what visitors see and click, such as layout, buttons, and animations.",
          "**Back-end developer:** builds what runs behind the scenes, such as databases, servers, and logic.",
          "**Full-stack developer:** handles both ends, useful when you don't want to coordinate two separate people.",
        ],
      },
      { type: "p", text: "Here's how that maps to real projects:" },
      {
        type: "ul",
        items: [
          "**Brochure or marketing site:** front-end-heavy, and sometimes a full-stack generalist is enough.",
          "**Web application with logins or a dashboard:** needs genuine back-end skill.",
          "**E-commerce store:** full-stack, ideally with specific platform experience (Shopify, WooCommerce, or a custom build).",
          "**CMS or headless build:** full-stack with CMS-specific experience, not just general coding skill.",
        ],
      },
      {
        type: "p",
        text: `See how we approach [custom web applications](${L.webApplications}), [e-commerce development](${L.ecommerce}), and [CMS and headless builds](${L.headlessCms}) on our services page.`,
      },
      {
        type: "p",
        text: "Ask directly: \"Have you built something like this before, and can I see it?\" A developer who's strong on marketing sites isn't automatically strong on a checkout flow, and a vague \"yes I can do that\" answer is worth pressing on.",
      },

      { type: "h2", text: "Can You Just Use AI Instead of Hiring a Developer?" },
      {
        type: "p",
        text: "Short answer: AI website builders handle simple, templated sites well. They struggle with anything custom, and they can't maintain or troubleshoot a site once something breaks.",
      },
      {
        type: "p",
        text: "AI tools are genuinely good at getting a basic brochure site or a quick prototype online fast. If you need five pages, a contact form, and a clean design, they can get you most of the way there.",
      },
      {
        type: "p",
        text: "Where they fall apart is custom logic: a booking system with specific rules, a checkout flow with unusual tax handling, an integration with a tool that isn't in the builder's template library. That's where a human developer earns their cost.",
      },
      { type: "p", text: "Ask yourself these four questions before deciding:" },
      {
        type: "ol",
        items: [
          "Does my site need any custom functionality beyond a template?",
          "Will it need to connect to another system (CRM, booking tool, payment processor)?",
          "Do I need someone accountable if something breaks after launch?",
          "Will this site need to grow or change significantly within a year?",
        ],
      },
      {
        type: "img",
        imageKey: "hire-ai-or-developer",
        width: 1536,
        height: 1024,
        file: "hire-a-web-developer-ai-or-developer-checklist",
        alt: "Decision checklist for whether an AI website builder or a human developer fits your project.",
        caption: "Answer yes to any of these and you need a developer.",
      },
      {
        type: "p",
        text: "If you answered yes to any of those, you need a developer, possibly one who uses AI tools to work faster, which is different from skipping the developer entirely.",
      },

      { type: "h2", text: "Where to Find and Hire a Web Developer" },
      {
        type: "p",
        text: "The usual sources are freelance marketplaces, job boards, referrals, and agencies. Each has a trade-off.",
      },
      {
        type: "ul",
        items: [
          "**Marketplaces (Upwork, Toptal, Fiverr):** large pool and lower average cost, but the vetting work is entirely on you.",
          "**Referrals:** often higher trust, but limited to who your network happens to know.",
          "**Agencies:** vetting is done for you, at a higher price point, with a team instead of one person.",
        ],
      },
      {
        type: "p",
        text: `None of these sources guarantee quality on their own. Wherever you find your developer, the vetting step below matters more than where you found them. To see what a vetted team ships, [see our work](${L.portfolio}).`,
      },

      { type: "h2", text: "How to Vet a Web Developer Before You Hire" },
      { type: "p", text: "Run through this before you sign anything:" },
      {
        type: "ol",
        items: [
          "Ask for 2–3 examples of similar projects, not just a general portfolio link.",
          "Request a short paid test project instead of judging on a conversation alone.",
          "Ask what happens if a bug appears a week after launch, and whether that is covered or billed separately.",
          "Confirm who owns the code, the domain, and any paid plugins once the project ends.",
          "Check for a written contract covering scope, timeline, and payment milestones.",
          "Ask directly how they handle scope changes mid-project.",
          "Read reviews critically: look for specifics, not just star ratings.",
          "Ask one technical question specific to your project and see if the answer is concrete or vague.",
        ],
      },
      {
        type: "img",
        imageKey: "hire-vetting-checklist",
        width: 1024,
        height: 1536,
        file: "hire-a-web-developer-vetting-checklist",
        alt: "Checklist for vetting a web developer before hiring.",
        caption: "Use this checklist before you sign with any web developer.",
        narrow: true,
      },
      {
        type: "p",
        text: "**Red flags:** no contract offered, no clear answer on post-launch support, and vague responses to direct technical questions.",
      },
      {
        type: "p",
        text: "One pattern worth watching for: a developer who answers \"I'll figure it out\" to a scope question is telling you something about how the whole project will go.",
      },

      { type: "h2", text: "Don't Stop at the Build: Who Handles What Happens After Launch?" },
      {
        type: "p",
        text: "Here's the part almost every hiring guide skips: your site rarely exists on its own. It needs to capture form submissions, maybe talk to a CRM, and possibly run a chatbot or route leads automatically.",
      },
      {
        type: "p",
        text: "A developer who only builds pages and a developer who can also wire up automation are not the same hire. It's worth knowing which one you're getting before you sign.",
      },
      {
        type: "p",
        text: "Picture two outcomes from the same project brief. Site one goes live, looks great, and every form submission lands in an inbox someone has to manually copy into a spreadsheet. Site two goes live and every submission flows straight into the CRM, triggers a follow-up email, and notifies the right person automatically. Same build budget, very different result six months later.",
      },
      {
        type: "img",
        imageKey: "hire-with-and-without-automation",
        width: 1536,
        height: 1024,
        file: "hire-a-web-developer-with-and-without-automation",
        alt: "Comparison of a standalone website versus a website connected to automation and business tools.",
        caption: "The same website, with and without automation behind it.",
      },
      {
        type: "p",
        text: `Learn more about our [workflow automation](${L.workflowAutomation}) and [AI agents and LLM workflows](${L.aiAgents}), read [what an AI automation company actually does](${L.aiAutomationCompany}), or see our [API and third-party integrations](${L.integrations}).`,
      },
      {
        type: "p",
        text: "Ask this during the hiring conversation, not after launch: \"Can you also connect this to [CRM/tool name], or is that a separate hire?\" The answer tells you whether you're buying a website or a system that actually runs your business.",
      },
      {
        type: "p",
        text: `If you're not sure whether your next hire can handle this side of the project, it's worth asking before you sign anything. [Talk to us about what your site needs to connect to](${L.estimate}).`,
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "How much does it cost to hire a web developer?",
            a: "Expect $25–$180 per hour or $500–$30,000+ per project depending on experience and scope. Project-based pricing is usually clearer than hourly if your scope is well defined from the start.",
          },
          {
            q: "Is it better to hire a freelancer or an agency?",
            a: "It depends on project complexity. A freelancer suits small, single-part projects; an agency suits multi-part work needing design, development, and ongoing support together under one roof.",
          },
          {
            q: "How long does it take to hire a web developer?",
            a: "Expect one to a few weeks from posting the project to signing a contract, depending on how many candidates you screen. That timeline is separate from the build itself, which varies by project size.",
          },
          {
            q: "What's the difference between a front-end and a full-stack developer?",
            a: "A front-end developer builds what users see and interact with (layout, buttons, pages). A full-stack developer handles both that visible layer and the server and database logic running behind it.",
          },
          {
            q: "Do I need a contract before work starts?",
            a: "Yes. A contract should cover scope, timeline, payment milestones, and who owns the code and assets once the project ends.",
          },
          {
            q: "Should I pay hourly or fixed-price?",
            a: "Fixed-price works best for a clearly defined scope. Hourly makes more sense for ongoing or open-ended work where the scope may shift.",
          },
          {
            q: "What questions should I ask before hiring a web developer?",
            a: "Ask for similar project examples, a short paid test task, post-launch support terms, and who owns the code when the project ends.",
          },
          {
            q: "Can a web developer also set up automation or integrations for my site?",
            a: `Some can and many can't, because it's a separate skill set from building pages. Ask directly before hiring if you need your site connected to a CRM, chatbot, or other tool. Our [workflow automation](${L.workflowAutomation}) work covers exactly this.`,
          },
        ],
      },

      { type: "h2", text: "The Bottom Line" },
      {
        type: "p",
        text: "Hiring a web developer comes down to matching the model to your project and vetting harder than you think you need to. Don't just compare quotes. Compare what's included, who's accountable after launch, and whether automation is part of the conversation from day one.",
      },
      {
        type: "p",
        text: "If you want a team that handles the build and the automation layer behind it, send us your details and we'll walk through what your project actually needs.",
      },
      {
        type: "cta",
        text: "Ready to scope your project?",
        label: "Get a free project estimate",
        to: L.estimate,
      },
    ],
  },
  {
    slug: "ai-automation-company-what-they-do-cost-how-to-vet-one",
    title: "AI Automation Company: What They Do, Cost & How to Vet One in 2027",
    seoTitle: "AI Automation Company 2027: Cost & How to Vet One | Nexoryn",
    metaDescription:
      "What an AI automation company does, what projects cost in 2027 ($200–$12,000), and how to check a vendor's system is live in production, not a demo.",
    category: "AI Automation",
    datePublished: "2026-11-26",
    dateModified: "2026-12-02",
    readMinutes: 7,
    excerpt:
      "What an AI automation company really does, what projects cost, how long they take, and the questions that separate a system running in production from a recorded demo.",
    image: "ai-thumbnail",
    imageAlt: "AI automation company in 2027: what they do, cost, and how to vet one — Nexoryn",
    ogImage: "/blog/images/ai-automation-company-thumbnail.png",
    author: {
      name: "Waseem",
      title: "Co-Founder",
      url: "https://www.linkedin.com/in/waseem-farooq-758a74251/",
    },
    byline:
      "Written by the Nexoryn team that scopes and builds these projects — not a content writer summarizing other agencies' pages.",
    intro:
      "Most companies searching for an AI automation company run into the same problem: half the vendors they talk to are selling a chatbot demo dressed up as \"full automation.\" An AI automation company designs, builds, and maintains AI-driven systems that handle work your team currently does by hand — not just licenses you a tool and walks away. This guide covers what these companies actually do, what projects really cost, and how to tell a vendor whose system is live in production from one who's still showing you a recording.",
    blocks: [
      { type: "h2", text: "What does an AI automation company actually do?" },
      {
        type: "p",
        text: "An AI automation company designs, builds, and maintains AI-driven systems that handle judgment-based work on your behalf — reading documents, routing requests, answering customer questions, and deciding what happens next — rather than just selling you a tool and leaving you to configure and run it yourself. That's the core distinction between a true automation company and a software vendor.",
      },
      { type: "p", text: "The distinction matters because a lot of \"AI automation\" marketing blurs the two. A real automation company:" },
      {
        type: "ul",
        items: [
          "Maps your actual workflow before building anything.",
          "Builds or configures the AI system to fit that workflow, not a generic template.",
          "Connects it to your existing tools (CRM, ERP, email, chat).",
          "Stays on to monitor and fix it after launch.",
        ],
      },
      {
        type: "img",
        imageKey: "ai-manual-to-automated",
        width: 1600,
        height: 900,
        file: "ai-automation-manual-to-automated",
        alt: "How an AI automation company turns a manual workflow into an automated one.",
        caption: "From a manual process to an automated one.",
      },

      { type: "h3", text: "AI automation vs. RPA — what's the difference?" },
      {
        type: "p",
        text: "Robotic process automation follows fixed rules: click here, copy this, paste there. AI automation handles judgment calls RPA can't — reading an unstructured email and deciding what it means, for example.",
      },
      {
        type: "table",
        head: ["", "Robotic process automation (RPA)", "AI automation"],
        rows: [
          ["Handles", "Fixed, rule-based steps", "Judgment-based, variable work"],
          ["Breaks when", "The input format changes", "Rarely — it adapts within limits"],
        ],
      },

      { type: "h2", text: "What services does an AI automation company offer?" },
      {
        type: "p",
        text: "Most AI automation companies cover a handful of overlapping service lines. Knowing the names helps you ask for the right thing.",
      },
      {
        type: "table",
        head: ["Service", "What it replaces", "Typical use case"],
        rows: [
          ["Workflow automation", "Manual data entry and routing between systems", "Moving a lead from your website to your CRM automatically"],
          ["Voice AI agents", "A human answering routine phone calls", "After-hours booking or support calls"],
          ["LLM workflows & AI agents", "A person reading and summarizing documents or tickets", "Triaging support tickets, summarizing contracts"],
          ["Data/document automation", "Manual data extraction from PDFs or forms", "Processing invoices or applications"],
          ["Chatbot/customer-facing automation", "A support rep answering common questions", "Website chat that resolves simple requests before escalating"],
        ],
      },
      {
        type: "p",
        text: `See how we approach [workflow automation](${L.workflowAutomation}), [LLM workflows and AI agents](${L.aiAgents}), and [voice AI agents](${L.voiceAgents}) on our services page.`,
      },
      {
        type: "p",
        text: "A vendor who can only build one of these is a specialist, not a full-service automation company. Neither is wrong — just confirm which one you're hiring before you sign.",
      },

      { type: "h2", text: "How much does an AI automation company cost?" },
      {
        type: "table",
        head: ["Project type", "Typical range", "What's usually included"],
        rows: [
          ["Single-workflow automation", "$200–$500", "One process mapped, built, and connected to one or two tools"],
          ["Multi-system integration", "$1,000–$4,000", "Several workflows, multiple tool connections, exception handling"],
          ["Custom AI agent build", "$3,000–$12,000", "A bespoke agent handling judgment-based tasks across systems"],
        ],
      },
      {
        type: "p",
        text: "Published pricing varies this much for a real reason: a platform-licensing fee and a custom build are priced on completely different models. Licensing a tool is a subscription. A custom build is a project — you're paying for the discovery, the integration work, and the ongoing monitoring, not just the software.",
      },
      {
        type: "p",
        text: "Ask which model a quote is based on before you compare two numbers side by side — a $400 licensing quote and a $10,000 custom-build quote aren't competing for the same job.",
      },
      {
        type: "img",
        imageKey: "ai-pricing-table",
        width: 1122,
        height: 1402,
        file: "ai-automation-pricing-table",
        alt: "AI automation pricing by project type, from single-workflow automation to custom AI agent builds.",
        caption: "Typical AI automation costs by project type.",
        narrow: true,
      },
      {
        type: "p",
        text: `Want the [full automation and web development pricing breakdown](${L.pricing}) for your project? Talk to us and we'll scope it with you.`,
      },

      { type: "h2", text: "How long does AI automation implementation take?" },
      {
        type: "table",
        head: ["Project type", "Typical timeline"],
        rows: [
          ["Single-workflow automation", "3–7 days"],
          ["Multi-system integration", "2–4 weeks"],
          ["Custom AI agent build", "1–3 months"],
        ],
      },
      {
        type: "p",
        text: "Three things stretch a timeline past the estimate. Legacy systems with no clean way to connect are one. Approval chains that need sign-off at every step are another. Messy data that needs cleanup before an AI system can trust it is the third. Ask a vendor which of these applies to your setup. A good one will flag it during discovery, not after the project starts slipping.",
      },

      { type: "h2", text: "How to tell if a vendor's automation is actually running in production" },
      {
        type: "p",
        text: "This is the question most buyers forget to ask, and it's the one that separates a real vendor from a demo artist. Run through this before you sign anything:",
      },
      {
        type: "ol",
        items: [
          "Ask to see the system running live, not a recorded demo.",
          "Ask what happens when it hits a case it can't handle — a good system escalates to a person; a weak one just fails silently.",
          "Ask who monitors it after launch, and how often.",
          "Ask for one reference you can actually contact, not a quote on a slide.",
          "Ask how long their oldest live deployment has been running without a rebuild.",
          "Ask what data the system needs access to, and who controls that access.",
        ],
      },
      {
        type: "img",
        imageKey: "ai-verification-checklist",
        width: 1086,
        height: 1448,
        file: "ai-automation-vendor-verification-checklist",
        alt: "Checklist for verifying an AI automation vendor's system is live, not a demo.",
        caption: "Use this checklist before you sign with any AI automation vendor.",
        narrow: true,
      },
      {
        type: "p",
        text: `Not sure what to ask yet? Send us a quote you already have and we'll walk through it with you. [Request a free audit](${L.audit}).`,
      },

      { type: "h2", text: "Red flags when hiring an AI automation company" },
      { type: "p", text: "Watch for these before you commit:" },
      {
        type: "ul",
        items: [
          "**Vague \"AI-powered\" claims with no specifics** — if they can't name the model or method, they may not know either.",
          "**No named, checkable case study** — a result you can't verify isn't a result.",
          "**Stale or unverifiable reviews** — check the dates, not just the star rating.",
          "**Pricing that's never broken down** — a single lump number with no line items is a red flag, not a simplicity.",
          "**No clear answer on who owns the code and data after delivery** — get this in writing before you start.",
        ],
      },

      { type: "h2", text: "Why the best AI automation company also builds your website" },
      {
        type: "p",
        text: "Most AI automation vendors treat your website as someone else's problem. They'll connect a chatbot or a lead-routing workflow to whatever site you already have. They won't check whether that site was actually built to carry it. Six months later, the automation vendor and the web vendor are both pointing at each other when something breaks.",
      },
      {
        type: "table",
        head: ["", "Typical AI vendor", "Typical web agency", "Nexoryn"],
        rows: [
          ["Builds the automation", "Yes", "No", "Yes"],
          ["Builds the website", "No", "Yes", "Yes"],
          ["Plans both together from the start", "Rarely", "Rarely", "Yes"],
          [
            "Who you call when the integration breaks",
            "Them, probably pointing at your web vendor",
            "Them, probably pointing at your AI vendor",
            "One team",
          ],
        ],
      },
      {
        type: "p",
        text: `Read more about our [website development services](${L.websiteDevelopment}) and our [API and third-party integrations](${L.integrations}).`,
      },
      {
        type: "cta",
        text: "See how we've shipped a site and its automation as one project, not two.",
        label: "See our work",
        to: L.portfolio,
      },

      { type: "h2", text: "Our process and pricing model" },
      {
        type: "p",
        text: "A clear process tells you more about a vendor than their website copy does. Here's the typical flow for a real engagement:",
      },
      {
        type: "ol",
        items: [
          "**Discovery:** understanding what you actually need automated, and why.",
          "**Process audit:** mapping the current manual workflow in detail.",
          "**Build:** developing and configuring the automation.",
          "**Integrate with your site:** connecting it to the systems your customers actually touch.",
          "**Launch and monitor:** going live, then watching for exceptions and fixing them.",
        ],
      },
      {
        type: "img",
        imageKey: "ai-process-five-steps",
        width: 1600,
        height: 900,
        file: "ai-automation-process-five-steps",
        alt: "Nexoryn's AI automation process from discovery to post-launch monitoring.",
        caption: "Our five-step AI automation process.",
      },
      {
        type: "p",
        text: `Pricing is set after discovery and the process audit, not quoted blind before anyone has mapped what you actually need built. That's also when the timeline above gets fixed to your specific setup, so the number and the date you sign off on don't move once the build starts. For what comes next, see our [ongoing performance and SEO work](${L.performanceSeo}).`,
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "How much does an AI automation company cost?",
            a: "It depends heavily on the pricing model. A single-workflow automation runs $200–$500; a custom AI agent build runs $3,000–$12,000. Ask which model — licensing or custom build — a quote is based on before comparing numbers.",
          },
          {
            q: "How long does AI automation implementation take?",
            a: "Simple single-workflow projects typically take 3–7 days. Multi-system integrations run 2–4 weeks, and custom agent builds take 1–3 months, especially with legacy systems or messy data involved.",
          },
          {
            q: "What's the difference between RPA and AI automation?",
            a: "RPA follows fixed, rule-based steps and breaks when the input changes. AI automation handles judgment-based work and adapts within limits — it's built for the cases RPA can't touch.",
          },
          {
            q: "What are red flags of a bad AI automation vendor?",
            a: "Vague \"AI-powered\" claims with no specifics, no checkable case study, unverifiable reviews, and pricing that's never broken into line items. See the full list above before signing anything.",
          },
          {
            q: "How do I know if a vendor's automation is actually running in production?",
            a: "Ask to see it live, not in a recorded demo, and ask what happens when it hits a case it can't handle. A vendor who dodges either question probably doesn't have a production system yet.",
          },
          {
            q: "Can an AI automation company also build or update our website?",
            a: "Yes — and it's worth asking for upfront. A site and its automation planned together avoid the handoff gap that shows up when two separate vendors built them months apart.",
          },
          {
            q: "Do I need an AI automation company, or can my team build this ourselves?",
            a: "If you already have in-house engineering bandwidth, maybe. Most mid-sized companies don't, which is why they bring in a vendor rather than building and maintaining it themselves.",
          },
        ],
      },

      {
        type: "p",
        text: "AI automation companies vary widely in what they actually deliver, so the question isn't just \"what do they offer\" — it's whether what they've built is real, running, and maintained. Use the verification checklist above before you sign anything, and ask for a line-item quote, not a single number. If you want a team that plans your automation and your website as one project instead of two separate headaches, send us your details and we'll walk through it with you.",
      },
      {
        type: "cta",
        text: "Prefer a quicker chat? Use the contact form, or message us on WhatsApp.",
        label: "Get a project-based quote",
        to: "/contact",
      },
    ],
  },
  {
    slug: "website-development-services-whats-included-2026-pricing",
    title: "Website Development Services: What's Included and What It Costs in 2027",
    seoTitle: "Website Development Services: 2027 Pricing Guide | Nexoryn",
    metaDescription:
      "Compare website development services, real 2027 pricing, and what's included — see how Nexoryn builds sites wired to automation from day one.",
    category: "Web Development",
    datePublished: "2026-11-25",
    dateModified: "2026-12-02",
    readMinutes: 8,
    excerpt:
      "What website development services actually include, what drives the price, what to check before you sign, and why the build should connect to your automation from day one.",
    image: "thumbnail",
    imageAlt: "Website development services: what's included and 2027 pricing — Nexoryn",
    ogImage: "/blog/images/website-development-services-thumbnail.png",
    author: {
      name: "Waseem",
      title: "Co-Founder",
      url: "https://www.linkedin.com/in/waseem-farooq-758a74251/",
    },
    byline:
      "Written by the Nexoryn team that scopes and builds these projects — not a content writer summarizing other agencies' pages.",
    intro:
      "Website development services cover the full design and technical build of a website — the front-end interface, the back-end systems, the content management setup, and the hosting and testing that keep it running. For mid-sized companies, these projects typically cost between $500 and $15,000, depending on scope.",
    blocks: [
      { type: "h2", text: "What \"website development services\" actually includes" },
      {
        type: "p",
        text: "Website development services cover the full technical build of a site: the front-end people see, the back-end that runs it, the content system behind it, hosting, and testing before launch.",
      },
      {
        type: "p",
        text: "That's five distinct pieces, and a vendor quoting only one or two of them is quoting an incomplete project:",
      },
      {
        type: "ul",
        items: [
          "**Front-end:** the pages, layout, and interactions a visitor sees and clicks through.",
          "**Back-end:** the server logic, databases, and APIs that make forms, logins, and dynamic content actually work.",
          "**CMS:** the system your team uses to update pages, blog posts, or product listings without a developer.",
          "**Hosting and infrastructure:** where the site lives, how fast it loads, and how it handles traffic spikes.",
          "**QA and testing:** checking the site across browsers, devices, and edge cases before it goes live.",
        ],
      },
      { type: "p", text: "Skip any one of these and you end up patching problems after launch instead of before it." },
      {
        type: "img",
        imageKey: "five-components",
        width: 1600,
        height: 900,
        file: "website-development-services-five-components",
        alt: "The five components of a website development service: front-end, back-end, CMS, hosting, and QA.",
        caption: "What's included in a full website development service.",
      },

      { type: "h2", text: "Website design vs. website development (the difference)" },
      {
        type: "p",
        text: "Design is how the site looks and feels. Development is the engineering that makes it work. You need both, and splitting them between two uncoordinated vendors is a common source of delays.",
      },
      {
        type: "table",
        head: ["", "Focuses on", "Typical deliverable"],
        rows: [
          ["Website design", "Layout, visuals, user experience", "Mockups, style guide"],
          ["Website development", "Code, databases, integrations", "A working, deployed site"],
        ],
      },

      { type: "h2", text: "Types of website development services (by project)" },
      {
        type: "p",
        text: "Not every \"website\" is the same build. The scope, timeline, and price shift a lot depending on what you're actually asking for.",
      },
      {
        type: "table",
        head: ["Service type", "Typical use case", "Typical timeline"],
        rows: [
          ["Business/marketing site", "Lead generation, company presence", "1–3 weeks"],
          ["Web application", "Customer portals, internal tools", "4–8 weeks"],
          ["E-commerce build", "Online stores, product catalogs", "4–6 weeks"],
          ["CMS or headless build", "Content-heavy sites, multi-channel publishing", "1–3 weeks"],
          ["API/third-party integration", "Connecting a site to existing business tools", "Varies by system (minor compression only)"],
        ],
      },
      {
        type: "p",
        text: `See how we approach [custom web applications](${L.webApplications}), [e-commerce development](${L.ecommerce}), and [headless CMS builds](${L.headlessCms}) on our services page.`,
      },
      {
        type: "p",
        text: "A marketing site and a web application are not the same project, even if both get called \"a website\" by the person requesting them. Confirm which one you actually need before you request quotes. It changes the timeline and the price by a wide margin.",
      },

      { type: "h2", text: "How much do website development services cost?" },
      {
        type: "table",
        head: ["Project type", "Typical range", "What's usually included"],
        rows: [
          ["Simple business site (5–10 pages)", "$500–$1,200", "Design, CMS setup, basic SEO"],
          ["Mid-size business site", "$1,400–$3,500", "Custom design, integrations, content migration"],
          ["Custom web application", "$5,000–$15,000", "Custom features, database design, ongoing dev"],
        ],
      },
      {
        type: "p",
        text: "The published ranges across agency sites vary this much because the real cost driver isn't the vendor's rate. It's scope. A five-page brochure site and a site with a customer login, a booking system, and three third-party integrations aren't priced the same way, even if both get called \"a business website.\"",
      },
      {
        type: "p",
        text: "The number that matters more than the headline price is what's excluded. Ask for a line-item breakdown, not a single total, before you compare quotes.",
      },
      {
        type: "img",
        imageKey: "pricing-table",
        width: 1148,
        height: 1371,
        file: "website-development-services-pricing-table",
        alt: "Website development pricing by project type, from simple business sites to custom web applications.",
        caption: "Typical website development costs by project size.",
        narrow: true,
      },
      {
        type: "p",
        text: `Want the [full automation and web development pricing breakdown](${L.pricing}) for your project? Talk to us and we'll scope it with you.`,
      },

      { type: "h2", text: "What to look for in a website development agency" },
      {
        type: "p",
        text: "A portfolio full of polished screenshots doesn't tell you much about how a vendor actually works. These signals do:",
      },
      {
        type: "ul",
        items: [
          "Have they built sites in your industry, or a comparable one?",
          "Do they walk you through a clear process: discovery, design, build, QA, launch?",
          "What happens after launch? Is support included, or billed separately?",
          "How do they handle scope changes mid-project?",
          "Do they show you a real, working staging site before launch, not just mockups?",
          "Who owns the code and the CMS login after the project ends?",
          "Can they explain their tech stack in plain language, without dodging the question?",
          "Do they have a documented QA process, or do they say \"we test everything\" with no specifics?",
        ],
      },
      {
        type: "img",
        imageKey: "vetting-checklist",
        width: 1086,
        height: 1448,
        file: "website-development-agency-vetting-checklist",
        alt: "Checklist for vetting a website development agency before you sign.",
        caption: "Use this checklist before you sign with any agency.",
        narrow: true,
      },
      {
        type: "p",
        text: `Run any vendor through this list before you sign anything. Have us walk through your project against it, and we'll answer every item directly. Send a [free audit request](${L.audit}).`,
      },

      { type: "h3", text: "Questions to ask before you sign" },
      { type: "p", text: "Bring these into any vendor call or RFP:" },
      {
        type: "ul",
        items: [
          "What's included in the quoted price, and what's billed separately?",
          "Who owns the final code, content, and login credentials?",
          "What does post-launch support cost, and what does it cover?",
          "How do you handle a scope change once the build has started?",
          "Can you show a site you've built that's still live and maintained today?",
          "If my site needs to connect to a CRM, chatbot, or workflow tool, who builds and owns that integration?",
          "What happens if the vendor who built my automation isn't the same team maintaining my site a year from now?",
          "Do you test the site and its connected systems together, or only the site on its own?",
        ],
      },
      {
        type: "p",
        text: "Questions 6–8 are the ones a generic web-dev agency can't answer well — they're the gap this whole page is built around.",
      },

      { type: "h2", text: "Why the best sites are built to work with your automation" },
      {
        type: "p",
        text: "Most agencies hand off a finished site and consider the project done. The systems that actually run the business afterward (lead routing, CRM updates, chatbots, booking flows) get bolted on separately, often by a second vendor who didn't build the site.",
      },
      {
        type: "p",
        text: "Picture a company that launches a new site. Six months later, they hire a different team to add a chatbot and connect it to their CRM. The two systems weren't designed together. The handoff is clunky: leads sit in the wrong place, follow-ups get missed, and fixing it afterward costs more than building it right the first time would have.",
      },
      {
        type: "p",
        text: `A site built alongside its automation layer avoids that gap. The forms, the chat widget, and the backend workflow routing a lead to the right person are planned as one system, not stitched together after the fact. Learn more about our [workflow automation](${L.workflowAutomation}) and [AI agents for your business](${L.aiAgents}).`,
      },
      {
        type: "cta",
        text: "See how a site and its automation can launch as one project, not two.",
        label: "See our work",
        to: L.portfolio,
      },
      {
        type: "table",
        head: ["", "Typical web agency", "In-house hire", "Nexoryn"],
        rows: [
          ["Builds the website", "Yes", "Yes", "Yes"],
          [
            "Plans the automation layer (CRM, chat, workflows) into the build",
            "Rarely — usually a separate vendor afterward",
            "Depends on one person's bandwidth",
            "Yes, from discovery onward",
          ],
          [
            "Who owns the handoff between site and automation",
            "Nobody — falls between two vendors",
            "You",
            "One team, one scope",
          ],
          [
            "Ongoing support after launch",
            "Often a separate contract",
            "Depends on headcount",
            "Defined in the original scope",
          ],
        ],
      },
      {
        type: "p",
        text: "**The gap that costs you later isn't the website — it's who owns what happens after someone fills out the form.**",
      },

      { type: "h2", text: "Our process (and what it costs)" },
      {
        type: "p",
        text: "A clear process is the best predictor of whether a project stays on budget. Here's the typical flow:",
      },
      {
        type: "ol",
        items: [
          "**Discovery:** defining goals, audience, and must-have features.",
          "**Scope and quote:** a line-item breakdown, not a single number.",
          "**Design and build:** front-end and back-end development in parallel.",
          "**Integrate automation:** connecting the site to CRM, chat, or workflow tools from the start, not after.",
          "**Launch and support:** QA, go-live, and a defined post-launch support plan.",
        ],
      },
      {
        type: "img",
        imageKey: "process-five-steps",
        width: 1600,
        height: 900,
        file: "website-development-process-five-steps",
        alt: "Nexoryn's website development process from discovery to post-launch support.",
        caption: "Our five-step website development process.",
      },
      {
        type: "p",
        text: `Pricing is set after discovery and scope, not quoted blind before anyone understands what you need. That's also when timelines and payment milestones get fixed, so the number you sign off on doesn't move once the build starts. For what comes next, see our [post-launch SEO and performance work](${L.performanceSeo}).`,
      },

      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "How much do website development services cost?",
            a: "It depends on scope more than anything else. Simple business sites run $500–$1,200; custom web applications with integrations run $5,000–$15,000. Get a line-item quote, not a single number, so you know exactly what you're paying for.",
          },
          {
            q: "What's the difference between web design and web development?",
            a: "Design covers how the site looks and feels. Development is the engineering (code, databases, integrations) that makes it work. Most projects need both handled by one coordinated team.",
          },
          {
            q: "How long does a website development project take?",
            a: "It depends on project type. A business or marketing site typically takes 1–3 weeks, a web application 4–8 weeks, and an e-commerce build 4–6 weeks.",
          },
          {
            q: "Do I need ongoing support after launch?",
            a: "Yes, at minimum for security updates and bug fixes. If your site connects to automation or integrations, make sure the support plan covers those connections too, not just the CMS.",
          },
          {
            q: "Should I hire a freelancer or an agency?",
            a: "Freelancers often cost less up front and can move quickly on a small, well-defined project. Agencies usually bring more accountability and bandwidth, which matters more as the project gets larger, more technical, or needs ongoing support. Neither is the right answer for everyone, so run whichever you're considering through the vetting checklist above and compare the answers.",
          },
          {
            q: "Can my website connect to my CRM, booking tools, or AI chat agents?",
            a: `Yes, this is standard for a modern business site, including [AI chat and voice agents](${L.voiceAgents}). It works best when it's planned into the build from the start, not added later.`,
          },
          {
            q: "What should I ask a website development company before signing?",
            a: "Cover ownership of code and logins, what's included in the price, how scope changes are handled, and post-launch support terms.",
          },
        ],
      },

      {
        type: "p",
        text: "Website development services done right cover the full build (front-end, back-end, CMS, hosting, and QA), priced against your actual scope, not a generic rate card. The agencies worth hiring explain their process clearly and plan your automation into the build from day one. Send us your project details and we'll walk through scope and pricing with you directly.",
      },
      {
        type: "cta",
        text: "Ready to scope your project?",
        label: "Get a project-based quote",
        to: "/contact",
      },
    ],
  },
];

export const getPostBySlug = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

/** "2026-11-25" -> "November 25, 2026" (fixed locale/zone so build and browser agree). */
export const formatPostDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
};

export const slugifyHeading = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
