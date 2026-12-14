export const RESEARCH = {
  title: "Simulating GPS-denied Autonomous UAV Navigation for Detection of Surface Water Bodies",
  conference: "International Conference of Unmanned Aircraft Systems (ICUAS) 2020, IEEE Explore",
  period: "MAR 2019 – MAY 2020",
  link: "https://ieeexplore.ieee.org/document/9213927",
  description: "Research focused on autonomous UAV navigation in GPS-denied environments, such as Mars, specifically for detecting surface water bodies."
};

export const SKILLS = [
  { group: "Languages", items: ["Go", "TypeScript", "JavaScript", "Python", "Java", "SQL"] },
  { group: "Frontend", items: ["React", "GraphQL", "Tailwind CSS", "Responsive design", "Accessibility"] },
  { group: "Backend & infrastructure", items: ["gRPC", "Node.js", "Django", "Docker", "Kubernetes", "AWS", "GCP", "CI/CD"] },
  { group: "AI tooling", items: ["Claude", "Cursor", "LLM APIs", "Agent skills & harnesses"] }
];

export const EXPERIENCE = [
  {
    company: "Syndio",
    role: "Software Engineer",
    period: "JUN 2025 - JUN 2026",
    location: "Remote, Canada",
    details: [
      "Led Slack App Launch for Syndi, Syndio's AI Assistant: Owned the design and delivery of a Slack app bringing Syndi's AI-powered workplace equity insights into customers' Slack workspaces, driving a 35% increase in Syndi weekly active users.",
      "Championed AI-Augmented Engineering: Built reusable Claude skills and agent harnesses that codify team standards for code generation, testing and review. Adopted team-wide, cutting pull request cycle time by roughly 30% and reducing production defects.",
      "Led Feature Flag Migration to LaunchDarkly: Migrated 400+ feature flags across all customer tenants to LaunchDarkly with zero downtime, enabling progressive rollouts, targeted releases and instant rollback.",
      "Built Automated Testing Pipeline for the Data Platform: Designed a scheduled pipeline that validates data ingestion and transformation workflows, catching regressions before production and cutting the Data Platform team's manual QA effort by 60%."
    ],
    tech: ["Go", "TypeScript", "React", "LLM APIs", "Claude", "Python", "LaunchDarkly", "CI/CD"]
  },
  {
    company: "Entain Australia",
    role: "Software Engineer",
    period: "AUG 2021 - MAY 2025",
    location: "Remote, Australia",
    details: [
      "Led Development of Ladbrokes Racing Club Project: Architected and implemented a comprehensive activity feed, encompassing database design and backend microservices. Directed GraphQL integration, reducing API latency by 23%. Designed and built the UI for runner profiles, leading to a successful launch that attracted over 13,000 new users.",
      "Spearheaded Securedocs Project for NZ Platform Migration: Engineered a secure document verification and storage system, leveraging Ory Hydra for service authentication and 1Password for secure credential management. Optimised performance with Go routines, cutting document processing times by 30%. Built the UI for managing documents in React, boosting the trading team's workflow efficiency by 16%.",
      "Technical Leadership and Mentorship: Contributed to backend and GraphQL technical strategy, providing guidance and mentoring junior engineers. Actively participated in code reviews and architectural discussions to drive best practices and system reliability."
    ],
    tech: ["Go", "gRPC", "Kubernetes", "SQL", "GraphQL", "TypeScript", "React"]
  },
  {
    company: "3 Crowns Technologies",
    role: "Software Engineer",
    period: "SEP 2020 – JUL 2021",
    location: "Remote, Australia",
    details: [
      "Microservices Migration and Kubernetes Adoption: Collaborated with a compact team to migrate to a microservices architecture, adopting Kubernetes for container orchestration. Led efforts to containerise Java applications and update services to Python 3. This improved system uptime by 40%.",
      "API Development and Automation: Designed and implemented several RESTful APIs with a strong focus on documentation and extensibility, enhancing maintainability and system interoperability across services. Developed an auto-update feature for sensor configurations on the Cellvisor gateway, eliminating manual reboots and boosting operational efficiency by 26%.",
      "Stakeholder Collaboration: Worked with stakeholders to define requirements, break down complex projects, and ensure efficient phased delivery. Actively contributed to architectural discussions, aligning technical solutions with business goals."
    ],
    tech: ["Python", "Django", "Java", "Docker", "Kubernetes"]
  },
  {
    company: "Woolworths Group",
    role: "Machine Learning Engineer",
    period: "APR 2020 - SEP 2020",
    location: "Remote, Australia",
    details: [
      "Led Sentiment Analysis Project: Performed sentiment analysis on voice of customer data using NLP techniques. This improved intent matching accuracy by 43% and increased customer satisfaction scores by 25%.",
      "Feature Deployment for High-Impact Chatbots: Implemented and deployed new features to various chatbots, impacting over 200,000 users, resulting in a 34% decrease in contact center transfers.",
      "Developed Near Real-Time Analytics Reports: Created analytics reports for bot training which were adopted by multiple teams. This enhanced bot performance by 20% and reduced training time by 50%."
    ],
    tech: ["Node.js", "Express", "Dialogflow", "BigQuery", "SQL", "Firebase DB"]
  }
];

export const SERVICES = {
  packages: [
    {
      name: "Starter",
      price: "$1,100",
      note: "one-off",
      blurb: "A sharp one-page site so customers can find you, trust you and contact you.",
      features: [
        "Single-page, mobile-first design",
        "Click-to-call, map & enquiry form",
        "Google Business Profile setup",
        "Basic SEO so you show up locally",
        "Live in about 1 week"
      ],
      highlight: false
    },
    {
      name: "Business",
      price: "$2,200",
      note: "one-off",
      blurb: "A full site for businesses that want to look established and win more enquiries.",
      features: [
        "Up to 5 pages (Home, Services, About, Gallery, Contact)",
        "Copywriting help & photo optimisation",
        "Online bookings or quote requests",
        "Local SEO & Google Analytics",
        "Live in about 2 weeks"
      ],
      highlight: true
    },
    {
      name: "Care Plan",
      price: "$79",
      note: "per month",
      blurb: "I look after the website so you can look after the business.",
      features: [
        "Hosting, SSL & domain management",
        "30 minutes of edits each month",
        "Backups, uptime & security monitoring",
        "Monthly traffic summary",
        "Cancel anytime"
      ],
      highlight: false
    }
  ],
  custom: {
    title: "Need more than a website?",
    text: "Ordering or booking systems, connecting the tools you already use like Square, Xero or Fresha, or automating the admin that eats your week. This is the work my engineering background is built for.",
    price: "from $3,500"
  },
  carePlus: "Want priority support and bigger monthly changes? Care Plus is $139 a month.",
  intro: "Founding client rate: my first five clients get Starter for $890 or Business for $1,790, in exchange for a short testimonial.",
  monthly: {
    title: "Rather pay monthly?",
    text: "No upfront cost. A one-page site is $89 a month and up to five pages is $169 a month, with the care plan included. Minimum 12 months, then keep going or buy it outright for $500."
  },
  addons: [
    { name: "Extra page", price: "$150" },
    { name: "Google Business Profile setup", price: "$190" },
    { name: "Copywriting", price: "$120 per page" },
    { name: "Online booking (Fresha, Square, Calendly)", price: "$250" },
    { name: "Online shop, up to 20 products", price: "from $1,800" },
    { name: "Ongoing local SEO", price: "$350 per month" }
  ],
  steps: [
    { title: "Free 15-min chat", text: "Tell me about your business and what you need. No jargon, no obligation." },
    { title: "Fixed quote", text: "You get a clear, fixed price up front. No surprise invoices." },
    { title: "Design & build", text: "I build it and share a live preview so you can request changes along the way." },
    { title: "Launch & support", text: "We go live, I show you how it works, and I stay on hand if you need me." }
  ],
  reasons: [
    { title: "Built properly", text: "Six years of production engineering, applied to a site that loads fast and doesn't break." },
    { title: "Made for phones", text: "Most people find local businesses on their phone, so that's where I design first." },
    { title: "Local and direct", text: "I'm on the Gold Coast. You deal with me, not an agency or an offshore team." },
    { title: "Yours to keep", text: "Your domain and content are always yours. Pay once and the site is yours too." }
  ]
};

export const FAQ = [
  {
    q: "What do you need from me to get started?",
    a: "A 15-minute chat about your business, your logo if you have one, and some photos. I can help with the wording, and if you don't have good photos we'll work out what to use."
  },
  {
    q: "Do I have to pay for hosting separately?",
    a: "No. The Care Plan covers hosting, security and backups. If you'd rather host it yourself, I'll hand everything over and you only pay for the build."
  },
  {
    q: "Can I change things on the site myself?",
    a: "Yes. I can set it up so you can update things like your menu, prices or opening hours yourself. On a Care Plan you can also just text me the change."
  },
  {
    q: "I already have a domain or a website. Can you work with that?",
    a: "Yes. I'll move your domain and email across without downtime, and keep anything from your current site that's working for you."
  },
  {
    q: "Will people actually find my site on Google?",
    a: "Every site is set up for local search: page titles, your Google Business Profile, fast loading and mobile-friendly. That's what Google looks at when someone nearby searches for what you do."
  },
  {
    q: "What happens if something breaks?",
    a: "On a Care Plan I monitor the site and fix problems, usually before you notice them. Without one, I'll still fix anything caused by my work for 30 days after launch."
  }
];
