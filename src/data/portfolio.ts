export type SocialLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  headline: string;
  summary: string;
  socials: SocialLink[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
};

export type SkillGroup = {
  title: string;
  label: string;
  skills: string[];
};

export type ProjectSection = {
  title: string;
  body: string[];
};

export type ArchitectureNode = {
  label: string;
  detail: string;
};

export type Project = {
  slug: "cloud-native-bookstore" | "ai-assisted-job-search" | "cinema-ticket-service";
  index: string;
  title: string;
  eyebrow: string;
  summary: string;
  longSummary: string;
  impact: string;
  period: string;
  repoLabel: string;
  repoUrl: string;
  technologies: string[];
  sections: ProjectSection[];
  architecture: ArchitectureNode[];
};

export const profile: Profile = {
  name: "Gaurang Jagtap",
  role: "Software Engineer",
  location: "Nottingham, United Kingdom",
  email: "gaurangjagtap2001@gmail.com",
  headline: "Software Engineer building reliable full-stack and cloud-native systems.",
  summary:
    "I work across application code, infrastructure, and delivery pipelines to turn requirements into maintainable software. My experience spans Java and Node.js services, React interfaces, automated testing, Azure, Kubernetes, and CI/CD.",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/gaurang-jagtap-013745244/",
    },
    { label: "GitHub", href: "https://github.com/Gaurang58" },
    { label: "GitLab", href: "https://gitlab.com/groups/devops7324424" },
  ],
};

export const outcomes = [
  {
    value: "25%",
    label: "faster API responses",
    detail: "through request handling and backend optimisation",
  },
  {
    value: "30%",
    label: "less manual deployment effort",
    detail: "through Docker-based GitLab CI/CD pipelines",
  },
  {
    value: "PR",
    label: "isolated test environments",
    detail: "automated with GitHub Actions, Azure, and OIDC",
  },
];

export const experiences: Experience[] = [
  {
    company: "Marks & Spencer",
    role: "Software Engineer Trainee",
    period: "Aug 2025 — Feb 2026",
    location: "London, UK",
    summary:
      "Worked across interconnected Java services, repositories, pipelines, and cloud environments to support reliable feature delivery.",
    highlights: [
      "Supported Spring Boot services and REST APIs from design and testing through deployment readiness and ongoing support.",
      "Designed pull-request-based test environments so features could be validated in isolation before merge.",
      "Automated provisioning and teardown with GitHub Actions and Azure, using OIDC to remove long-lived cloud credentials.",
    ],
    technologies: ["Java", "Spring Boot", "Azure", "AKS", "GitHub Actions", "OIDC"],
  },
  {
    company: "Anikaay Integration",
    role: "Software Engineer",
    period: "Jul 2022 — Aug 2023",
    summary:
      "Built and improved backend capabilities for a customer-facing property booking platform, with a focus on performance, testing, and dependable releases.",
    highlights: [
      "Designed REST APIs with Node.js and Express, improving response times by 25% through focused optimisation.",
      "Worked with SQL and NoSQL data models and added unit and integration coverage using Jest and Mocha.",
      "Built Docker-based GitLab pipelines that reduced manual deployment effort by 30%, while using Grafana to investigate production behaviour.",
    ],
    technologies: ["Node.js", "Express", "SQL", "MongoDB", "Docker", "GitLab CI", "Grafana"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Application development",
    label: "01 / BUILD",
    skills: ["Java", "Spring Boot", "Node.js", "Express", "React", "REST APIs", "Python", "SQL / NoSQL"],
  },
  {
    title: "Cloud & infrastructure",
    label: "02 / OPERATE",
    skills: ["Microsoft Azure", "AKS", "Docker", "Kubernetes", "Terraform", "Helm", "Linux", "AWS fundamentals"],
  },
  {
    title: "Delivery systems",
    label: "03 / SHIP",
    skills: ["GitHub Actions", "GitLab CI/CD", "Infrastructure as Code", "Release automation", "OIDC", "Git"],
  },
  {
    title: "Quality & reliability",
    label: "04 / VERIFY",
    skills: ["TDD", "Unit testing", "Integration testing", "Jest", "Mocha", "Grafana", "Debugging", "Incident support"],
  },
];

export const projects: Project[] = [
  {
    slug: "cloud-native-bookstore",
    index: "01",
    title: "Cloud-Native Bookstore Platform",
    eyebrow: "Full-stack platform / DevOps",
    summary:
      "A multi-repository bookstore system with separate React experiences, a tested Node.js API, reusable delivery pipelines, and Azure infrastructure defined with Terraform.",
    longSummary:
      "An end-to-end academic and independent engineering project exploring how application teams can build, validate, package, and deploy multiple services consistently. The system separates user and admin experiences, backend concerns, shared pipeline logic, and foundational infrastructure into focused repositories.",
    impact: "Reusable CI/CD patterns across a multi-service system",
    period: "2024",
    repoLabel: "Explore GitLab group",
    repoUrl: "https://gitlab.com/groups/devops7324424",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Docker",
      "Terraform",
      "GitLab CI/CD",
      "Azure Container Apps",
    ],
    architecture: [
      { label: "User + Admin", detail: "React applications" },
      { label: "Book API", detail: "Node.js / Express" },
      { label: "Shared pipelines", detail: "Validate, build, deploy" },
      { label: "Azure platform", detail: "Terraform + Container Apps" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "A full-stack product is more than its interface and API. Multiple deployable components need consistent build rules, infrastructure, testing, and release behaviour without duplicating pipeline logic in every repository.",
          "This project treated delivery architecture as part of the product, creating a small but complete software system rather than a single isolated application.",
        ],
      },
      {
        title: "Responsibilities",
        body: [
          "Designed the repository boundaries, implemented full-stack application components, containerised services, created infrastructure definitions, and assembled reusable GitLab pipeline templates.",
          "The public group contains dedicated repositories for the user frontend, admin frontend, backend service, foundation infrastructure, Terraform modules, and shared pipelines.",
        ],
      },
      {
        title: "Architecture & decisions",
        body: [
          "Application repositories remain independently deployable while consuming shared validation, build, and deployment templates. This keeps service-specific configuration close to the service and centralises repeatable delivery behaviour.",
          "Terraform provisions Azure resources, Docker creates portable service artifacts, and Azure Container Apps provides the runtime target. Stateless application patterns keep deployment options flexible.",
        ],
      },
      {
        title: "Testing & delivery",
        body: [
          "The backend includes automated route tests and generated coverage reporting. GitLab CI templates separate validation, Node/React builds, infrastructure operations, and Azure deployment into understandable stages.",
          "The result is a demonstrable SDLC flow from source and test execution through container build and cloud delivery.",
        ],
      },
      {
        title: "Outcome",
        body: [
          "The strongest outcome is the system-level view: application code, infrastructure, and delivery automation are represented as one coherent platform with reusable patterns rather than unrelated scripts.",
        ],
      },
    ],
  },
  {
    slug: "ai-assisted-job-search",
    index: "02",
    title: "AI-Assisted Job Search",
    eyebrow: "Python automation / Data workflow",
    summary:
      "A scheduled Python workflow that retrieves jobs, normalises and deduplicates results, scores relevance, checks sponsorship wording, and delivers a ranked email report.",
    longSummary:
      "A practical automation built to reduce repetitive searching and turn a noisy stream of job listings into a consistent, ranked daily report. It combines third-party data, explicit scoring rules, persistence, report generation, and scheduled execution.",
    impact: "From raw listings to a ranked daily report",
    period: "2026",
    repoLabel: "View GitHub repository",
    repoUrl: "https://github.com/Gaurang58/ai-assisted-job",
    technologies: ["Python", "REST APIs", "SQLite", "GitHub Actions", "HTML email", "Adzuna"],
    architecture: [
      { label: "Fetch", detail: "Adzuna API" },
      { label: "Process", detail: "Normalise + dedupe" },
      { label: "Rank", detail: "Profile scoring" },
      { label: "Deliver", detail: "SQLite + email report" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "Job searches involve repeated filtering across overlapping listings. The useful signal is not simply whether a role contains a keyword, but whether its stack, level, location, and sponsorship language match a candidate profile.",
        ],
      },
      {
        title: "Responsibilities",
        body: [
          "Designed and implemented the workflow as a set of clear stages: retrieval, data normalisation, duplicate removal, scoring, sponsorship checks, persistence, and report generation.",
        ],
      },
      {
        title: "Architecture & decisions",
        body: [
          "The workflow uses API data rather than browser scraping, making the input more structured and dependable. SQLite records previously seen roles so repeated runs do not treat the same listing as new.",
          "Configuration is kept outside source control through environment variables, while GitHub Actions provides both a daily schedule and manual execution.",
        ],
      },
      {
        title: "Testing & delivery",
        body: [
          "The application can run locally in a virtual environment and produces a browsable HTML report before email delivery. Its modular processing steps make scoring and data-source improvements independently testable.",
        ],
      },
      {
        title: "Outcome",
        body: [
          "The MVP turns an open-ended search task into a repeatable data pipeline and a concise ranked output, with a clear path toward additional sources and richer application tracking.",
        ],
      },
    ],
  },
  {
    slug: "cinema-ticket-service",
    index: "03",
    title: "Cinema Ticket Service",
    eyebrow: "Node.js / Domain modelling",
    summary:
      "A compact Node.js service implementing ticket purchase rules with explicit validation, dependency boundaries, and automated tests using the native test runner.",
    longSummary:
      "A focused coding exercise centred on translating a written set of cinema purchase rules into maintainable application logic. The value is in precise domain modelling, defensive validation, and tests that make the expected behaviour visible.",
    impact: "Business rules expressed as testable code",
    period: "2026",
    repoLabel: "View GitHub repository",
    repoUrl: "https://github.com/Gaurang58/dwp-cinema-tickets-node",
    technologies: ["Node.js", "JavaScript", "Domain modelling", "Validation", "Node test runner"],
    architecture: [
      { label: "Request", detail: "Account + tickets" },
      { label: "Validate", detail: "Purchase constraints" },
      { label: "Calculate", detail: "Cost + seats" },
      { label: "Coordinate", detail: "Payment + reservation" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "Ticket purchases have coupled rules: valid account identifiers, purchase limits, ticket-specific prices, and seat allocation behaviour. A correct solution must reject invalid combinations before causing payment or reservation side effects.",
        ],
      },
      {
        title: "Responsibilities",
        body: [
          "Implemented the ticket service in modern Node.js, modelled the purchase rules, kept external payment and seat-reservation services behind clear boundaries, and documented local execution.",
        ],
      },
      {
        title: "Architecture & decisions",
        body: [
          "Validation is handled before external collaborators are called. Calculation and orchestration remain readable, allowing the domain rules to be reviewed independently from infrastructure concerns.",
          "The solution uses ECMAScript modules and Node's built-in test runner, keeping the dependency surface deliberately small.",
        ],
      },
      {
        title: "Testing & delivery",
        body: [
          "Automated tests cover valid purchase behaviour and invalid inputs, including edge cases around ticket combinations and purchase constraints. A watch command supports fast local feedback.",
        ],
      },
      {
        title: "Outcome",
        body: [
          "The exercise demonstrates an ability to turn specification text into explicit, testable behaviour while keeping side effects controlled.",
        ],
      },
    ],
  },
];

export const projectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
