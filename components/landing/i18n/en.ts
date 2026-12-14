// English. Same structure as fr.ts.
import type { Dict } from "./fr"

const en: Dict = {
  langName: "English",

  common: {
    tagline: "Digital transformation",
    locations: "Tunisia · International",
    nav: ["AI & Data", "Private Cloud", "Web & Cloud", "Case studies", "Blog"],
    home: "Home",
    consultation: "Consultation",
    menu: "Menu",
    close: "Close",
    language: "Language",
    writeUs: "Write to us:",
    ctaConsult: "Book a consultation",
    ctaWrite: "Email us",
    learnMore: "Learn more",
    thanks: "Let's talk about your digital transformation.",
    footerWords: [
      ["cloud", "private cloud", "secure private cloud", "private cloud", "cloud"],
      ["ai", "ai & data", "machine learning", "computer vision", "ai & data", "ai"],
      ["web", "web & cloud", "custom apps", "cloud architecture", "performance"],
      ["auto", "automation", "rpa & workflows", "bi & analytics", "forecasting"],
    ],
  },

  home: {
    heroLines: ["AIBC®", "Digital"],
    description:
      "AIBC drives your digital transformation: private cloud, AI & data, web solutions and automation. Secure, tailored, and clear to your teams.",
    ctaCases: "See case studies",
    rail: "Digital transformation",
    services: [
      { title: "AI & Data", description: "Advanced analytics and intelligent automation for faster decisions." },
      { title: "Private Cloud", description: "Secure hosting with full confidentiality and control." },
      { title: "Web & Cloud Solutions", description: "Tailor-made, scalable, high-performance platforms." },
      { title: "Digital Consulting", description: "Aligning your goals with the right technologies." },
      { title: "Automation", description: "Automated workflows that raise productivity." },
      { title: "Strategic Analytics", description: "Data analytics, BI and forecasting on your business data." },
    ],
    bigText:
      "A technology partner that stays accountable after go-live. Secure, tailored and built around your teams.",
    smallText:
      "A digital project is more than shipping code. It has to fit how your teams work and protect the data it handles.",
    cascade: [
      ["AIBC®", "Digital"],
      ["Invest", "for impact"],
      ["Digital", "education"],
      ["Strategic", "markets"],
      ["Digital", "economy"],
      ["Trusted", "partner"],
      ["Long-term", "vision"],
      ["AIBC®", "Digital"],
    ],
    expertise: {
      heading: ["Our", "Expertise"],
      left: "Secure",
      right: "Tailored",
      cloud: {
        title: "Private Cloud",
        description: "Local infrastructure, hardened security and full compliance. Your data stays under your control.",
      },
      ai: {
        title: "AI & Data",
        description: "Machine learning, computer vision and smart chatbots, connected to your real data.",
      },
      automation: {
        title: "Automation",
        description: "RPA, workflows and BI to save time, reduce errors and monitor activity continuously.",
      },
    },
    method: {
      heading: "Method",
      description:
        "Every project is framed around your real priorities: goals, responsibilities and acceptance criteria agreed together.",
      linkConsult: "Consultation",
      linkCases: "Case studies",
      items: [
        { title: "Technology audit", description: "A clear picture of your systems, your data and your business priorities." },
        { title: "Tailored architecture", description: "Solutions sized for how you actually work, no more, no less." },
        { title: "Security & compliance", description: "Confidentiality, data residency and access control by design." },
        { title: "Regular demos", description: "Visible deliveries so decisions are made early and surprises avoided." },
        { title: "Phased rollout", description: "A step-by-step transition of priority services, without disrupting operations." },
        { title: "Iterations", description: "Short feedback loops between your business and IT teams." },
        { title: "Documented handover", description: "Your teams stay in control of the solution after go-live." },
      ],
    },
    sectors: {
      title: "Sectors",
      description: "Concrete technology challenges in demanding industries.",
      items: [
        { title: "Financial services", description: "Confidentiality · traceability" },
        { title: "Healthcare", description: "Sensitive data protected" },
        { title: "E-commerce", description: "Operations · inventory · demand" },
        { title: "Industry", description: "Automation · monitoring" },
        { title: "Retail", description: "Tailored management tools" },
        { title: "Services", description: "Private cloud · continuity" },
        { title: "AI & Data", description: "Our artificial intelligence solutions" },
        { title: "Consultation", description: "Talk about your project" },
        { title: "Blog", description: "Articles and insights" },
      ],
    },
  },

  ai: {
    thanks: "Have a use case in mind? Let's talk.",
    heroLines: ["AI &", "Data"],
    eyebrow: "AI & Data Solutions",
    lead: "Artificial Intelligence for Your Performance",
    description:
      "AIBC delivers end-to-end AI solutions, from strategy to implementation, to automate your processes and secure your assets.",
    ctaStart: "Start a project",
    ctaSolutions: "See our solutions",
    rail: "Artificial intelligence",
    solutions: [
      {
        title: "Intelligent Surveillance with Computer Vision",
        label: "Computer vision",
        description: "Advanced surveillance systems using deep learning for real-time detection.",
        features: ["Perimeter intrusion detection", "Secure facial recognition", "Behavioural analysis", "Automatic real-time alerts"],
      },
      {
        title: "Next-Generation Chatbots",
        label: "Conversational agents",
        description: "Intelligent conversational agents for customer support and operational monitoring.",
        features: ["24/7 multilingual support", "CRM & ERP integration", "Continuous learning"],
      },
      {
        title: "Predictive Analytics & Strategic Data",
        label: "Data & forecasting",
        description: "Turn raw data into actionable insights to stay ahead of the competition.",
        features: ["Sales forecasting", "Inventory optimisation", "Advanced customer segmentation", "Predictive maintenance"],
      },
    ],
    approach: {
      heading: ["Our", "approach"],
      left: "End-to-End",
      right: "Methodology",
      label: "End-to-End",
      title: "A rigorous methodology to make your AI transformation succeed.",
      steps: [
        { title: "Audit & Strategy", text: "Assessing your data and defining business objectives." },
        { title: "POC & Design", text: "Building a proof of concept and designing the architecture." },
        { title: "Development", text: "Model training and software integration." },
        { title: "Deployment", text: "Secure production release and ongoing maintenance." },
      ],
    },
    usage: {
      label: "Designed for real use",
      title: "A clear use case before choosing a model",
      paragraphs: [
        "We start from a concrete task: finding information, qualifying a request, detecting an event or anticipating a change. We then check the quality and availability of the data, the integrations required and the level of control your teams expect.",
        "This step avoids launching an oversized project or putting a tool into production that doesn't meet field constraints. A limited prototype tests usefulness, accuracy and failure cases before any large-scale rollout.",
      ],
      imageAlt: "Development and data analysis screen",
      caption: "Useful AI fits into existing work and is evaluated over time.",
    },
    trust: {
      label: "Trust and control",
      title: "AI must stay explainable, controllable and useful",
      paragraphs: [
        "Sensitive data, uncertain answers and possible errors must be addressed from the design stage. Together we define the system's limits and the level of human validation that fits the risk.",
      ],
      steps: [
        { title: "Controlled data", text: "Clarify which data can be used, where it is hosted, who can access it and how long it is kept." },
        { title: "Verifiable answers", text: "Set up reference sources, representative tests and escalation paths when the system is uncertain." },
        { title: "Post-launch monitoring", text: "Track quality over time, gather business feedback and re-evaluate the system when data or needs change." },
      ],
    },
  },

  cloud: {
    thanks: "Ready to secure your infrastructure?",
    heroLines: ["Private", "Cloud"],
    eyebrow: "Security & Performance",
    lead: "Private Cloud & Secure Infrastructure",
    description:
      "Take back control of your data with our local private infrastructure, or secure your existing cloud environment with our expertise.",
    ctaExpert: "Talk to a cloud expert",
    ctaApproach: "Discover our approach",
    rail: "Data sovereignty",
    why: {
      label: "Why AIBC",
      title: "Why choose AIBC Private Cloud?",
      paragraph: "Unlike public cloud offerings, our Private Cloud gives you full isolation and dedicated infrastructure.",
      items: [
        { title: "Local Hosting", description: "Your data never leaves the country, ensuring sovereignty and compliance." },
        { title: "Full Isolation", description: "Dedicated resources, so no slowdowns caused by “noisy neighbours”." },
        { title: "Bank-Grade Security", description: "End-to-end encryption and 24/7 monitoring by our SOC experts." },
      ],
    },
    public: {
      heading: ["Public", "cloud"],
      left: "AWS · Azure",
      right: "Google Cloud",
      label: "Securing the Public Cloud",
      title: "Already on AWS, Azure or Google Cloud? We help you make them impenetrable.",
      items: [
        "Cloud Security Audit",
        "Identity Management (IAM)",
        "GDPR & Local Compliance",
        "Vulnerability Management",
        "Advanced Firewall & WAF",
        "Backup & Disaster Recovery",
      ],
    },
    continuity: {
      label: "Business continuity",
      title: "Infrastructure built for the unexpected, not just for launch day",
      paragraphs: [
        "Availability depends as much on preparation as on technology. We help you clarify priority services, dependencies, recovery objectives and responsibilities during an incident. Backups must be protected, tested and paired with a procedure your teams can actually follow.",
        "Depending on your context, the plan may include a phased migration, temporary coexistence with existing systems, restore tests and suitable monitoring. The scope is documented before operations begin, to reduce downtime and unexpected costs.",
      ],
      imageAlt: "IT infrastructure and network equipment",
      caption: "Hosting choices aligned with your data, your risks and your business requirements.",
    },
    framework: {
      sticky: "Security",
      stickyDescription: "A clear decision framework, built with your team.",
      label: "A clear decision framework",
      title: "What we define with your team",
      paragraph:
        "The right model isn't necessarily “all private” or “all public”. We compare operational, regulatory and financial constraints to define an architecture that fits your reality, then plan the transition at a controlled pace.",
      steps: [
        { title: "Architecture and costs", text: "Understand workloads, dependencies and capacity needs before choosing components." },
        { title: "Access and protection", text: "Define identities, privileges, encryption, logging and review procedures." },
        { title: "Operations and reversibility", text: "Specify who monitors, who responds, how data is restored and how the setup can evolve." },
      ],
      cta: "Request a free consultation",
    },
  },

  web: {
    thanks: "Talk to an expert today.",
    heroLines: ["Web &", "Cloud"],
    eyebrow: "Tailor-made",
    lead: "Tailor-Made Web & Cloud Solutions",
    description:
      "Design and delivery of fast, accessible and scalable platforms that take your business to new heights.",
    ctaStart: "Start a project",
    ctaExpertise: "Our areas of expertise",
    rail: "Performance & Impact",
    impact: {
      label: "Performance & Impact",
      title: "Our solutions don't just look good, they are built to perform.",
      paragraphs: [
        "We track rigorous metrics to make sure your investment creates real value.",
        "Criteria agreed together: processing time, data quality, adoption or fewer repetitive tasks.",
      ],
      items: [
        { title: "Business goal", description: "What outcome should change for your teams or your customers?" },
        { title: "Real usage", description: "Who will use the tool, on which device and in what context?" },
        { title: "Acceptance criteria", description: "How do we check together that the solution meets the need?" },
        { title: "What comes next", description: "Who will maintain the solution and how can it evolve?" },
      ],
      imageAlt: "Development team working on an application",
    },
    expertise: {
      heading: ["Our", "domains"],
      left: "Web · Mobile",
      right: "Business apps",
      steps: [
        { title: "Web Development", text: "Corporate sites, e-commerce and complex web applications (React, Next.js, Node.js)." },
        { title: "Mobile Apps", text: "Native and hybrid solutions for iOS and Android (React Native, Flutter)." },
        { title: "Business Software", text: "Custom ERP, CRM and business tools to automate your workflows." },
      ],
    },
    durable: {
      label: "Built to last",
      title: "The details that make the difference after delivery",
      paragraph:
        "A business tool must work with your existing data and systems, and stay easy to evolve. We make architecture choices and dependencies visible before they become constraints for your teams.",
      steps: [
        { title: "Integrations", text: "Controlled connectors and exchanges with your tools, APIs and data sources." },
        { title: "Security", text: "Role-based access, data protection and documented decisions." },
        { title: "Experience", text: "Journeys adapted to field use, devices and accessibility needs." },
        { title: "Maintainability", text: "Documentation, tests and knowledge transfer planned for the long run." },
      ],
    },
    process: {
      sticky: "Process",
      stickyDescription: "How do you get your solution? Four steps, from the first conversation to support.",
      steps: [
        { title: "Initial Consultation", text: "We discuss your needs, your challenges and your business goals." },
        { title: "Proposal & Quote", text: "A detailed proposal with architecture, budget and provisional timeline." },
        { title: "Agile Development Cycle", text: "Iterative development with regular demos and client feedback." },
        { title: "Deployment & Support", text: "Go-live, team training and ongoing technical support." },
      ],
      cta: "Talk to an expert today",
    },
  },

  cases: {
    thanks: "A similar project? Let's talk.",
    heroLines: ["Case", "studies"],
    eyebrow: "Illustrative scenarios",
    lead: "Transformation scenarios",
    description:
      "These illustrative scenarios show common digital transformation challenges. They are not client references or measured results: every engagement is scoped to its own context, constraints and success indicators.",
    cta: "Discuss your project",
    rail: "Transformation scenarios",
    challenge: "The challenge",
    target: "A working target",
    ctaSimilar: "Get similar results",
    studies: [
      {
        title: "Preparing a cloud migration for financial services",
        client: "Illustrative scenario: financial services",
        challenge:
          "Legacy applications and sensitive data make hosting, recovery and access-control decisions especially important.",
        result:
          "Define a target architecture, document dependencies and agree on validation indicators before planning the migration.",
        tags: ["Private Cloud", "Finance", "Sovereignty"],
      },
      {
        title: "Exploring computer vision on an industrial site",
        client: "Illustrative scenario: industrial site",
        challenge:
          "Teams need to spot priority events across large areas without being flooded by irrelevant alerts.",
        result:
          "Validate capture conditions, test representative events and define how humans handle alerts before a wider rollout.",
        tags: ["AI", "Computer Vision", "Security"],
      },
      {
        title: "Improving supply chain visibility",
        client: "Illustrative scenario: distribution",
        challenge: "Manual updates, scattered tools and inventory gaps make operations hard to track.",
        result:
          "Map information flows, automate repetitive exchanges and measure data quality with operational teams.",
        tags: ["Web & Cloud", "Logistics", "Automation"],
      },
    ],
    beyond: {
      label: "Beyond technology",
      title: "Results start with the right questions",
      paragraphs: [
        "A high-performing architecture only has value if it answers a clear operational constraint. Before recommending a solution, we seek to understand the users involved, the systems to connect, the security requirements and the cost of the status quo.",
        "To assess a project similar to yours, we can start with a scoping conversation: scope, dependencies, risks, possible options and success criteria. You leave with a more structured view of the next decisions, even if the project isn't fully defined yet.",
      ],
    },
  },

  blog: {
    thanks: "A question for your organisation? Write to us.",
    heroLines: ["Blog &", "Insights"],
    eyebrow: "Articles",
    description: "Expertise, trends and lessons learned on secure digital transformation.",
    ctaRead: "Read the articles",
    rail: "Blog & Insights",
    featured: {
      index: "Featured",
      label: "Generative AI · Private cloud",
      title: "The generative AI revolution in the private cloud",
      text: "How to evaluate a generative assistant hosted in a controlled environment: use cases, source quality, access rights, human validation and the criteria for a useful pilot.",
      short: "Use cases, source quality, access rights, human validation and the criteria for a useful pilot.",
      imageAlt: "Data network around the Earth",
      cta: "Discuss it with us",
    },
    readTime: "read",
    posts: [
      {
        title: "The impact of AI on perimeter surveillance in 2025",
        excerpt:
          "Computer vision can help spot unusual events, but quality depends on context, camera conditions and how alerts are handled. Here are the questions to settle before a pilot.",
        date: "15 May 2025",
        category: "AI & Security",
      },
      {
        title: "Why private cloud is becoming a standard for banks",
        excerpt:
          "Sovereignty, continuity and access control are important criteria, but on their own they are not enough to choose an architecture. This article offers a framework for comparing the options.",
        date: "10 May 2025",
        category: "Cloud",
      },
      {
        title: "HR process automation: a measurable productivity gain",
        excerpt:
          "HR automation works best when it removes repetitive tasks without making exceptions harder to handle. We walk through how to spot a suitable process and measure its progress.",
        date: "2 May 2025",
        category: "Automation",
      },
    ],
    decisions: {
      label: "Informed decisions",
      title: "Concrete guidance for your next digital choices",
      paragraphs: [
        "Our topics cover the questions that come up when launching or evolving a project: how to reduce integration risk, which data to prepare, how to define a pilot, and how to plan operations once the solution is used every day.",
        "Have a question about your organisation? Share your context with our team to turn a technology idea into realistic next steps.",
      ],
      imageAlt: "Professionals reviewing information on a screen",
      cta: "Discuss a topic",
    },
  },

  contact: {
    thanks: "We look forward to your message.",
    heroLines: ["Get in", "touch"],
    lead: "Book your Digital Consultation",
    description:
      "Let's discuss your AI, cloud or automation projects. Our team will listen to understand your constraints, clarify the options and identify a useful first step, without imposing a predefined solution.",
    ctaForm: "Fill in the form",
    rail: "Digital consultation",
    formLabel: "Send us a message",
    formTitle: "Fill in the form and we'll get back to you.",
    direct: "Contact us directly",
    emailLabel: "Email",
    hqLabel: "Headquarters",
    hq: "Tunis, Tunisia · International",
    imageAlt: "AIBC team in a meeting",
    form: {
      name: "Full name",
      namePh: "Your name",
      email: "Business email",
      emailPh: "you@company.com",
      subject: "Topic of interest",
      subjectPh: "e.g. Private Cloud solution",
      message: "Your project / message",
      messagePh: "Briefly describe your needs...",
      submit: "Send my request",
      responseTime: "We usually reply within 24 hours.",
      defaultSubject: "Consultation request",
      mailName: "Name",
      mailMessage: "Message",
      doneTitle: "Message ready!",
      doneText: "Your email app has opened with your request. Send it so it reaches us. Thank you for getting in touch!",
      again: "Send another message",
    },
    first: {
      label: "A useful first conversation",
      title: "You don't need a full specification",
      paragraph:
        "A few details about your situation are enough to prepare the conversation. Together we can pin down the problem to solve, the people involved and the constraints to consider.",
      steps: [
        { title: "Your context", text: "Describe your business, your users and the difficulty that led you to look for a solution." },
        { title: "Your constraints", text: "Mention the tools already in place, security requirements, deadlines or known dependencies." },
        { title: "The next step", text: "We identify the missing information and the scoping format that fits your project's maturity." },
      ],
    },
  },
}

export default en
