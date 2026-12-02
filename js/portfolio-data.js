/**
 * DevSync Portfolio Configuration Data
 * Extracted directly from Vikas Rai's Master Resume
 */
const PortfolioData = {
  personal: {
    name: "VIKAS RAI",
    brandName: "VIKAS RAI",
    heroGreeting: "Hey, 👋 I'm a Senior Full Stack Engineer",
    heroTitle: "VIKAS RAI",
    role: "Senior Full Stack Engineer | .NET & Azure GenAI | Technical Lead",
    statusText: "IMMEDIATE JOINER • AVAILABLE FOR SENIOR & LEAD ROLES",
    email: "vikasrai704@gmail.com",
    phone: "+91 7011214746",
    location: "New Delhi, India",
    linkedin: "https://linkedin.com/in/virtualvr",
    linkedinHandle: "linkedin.com/in/virtualvr",
    github: "https://github.com/VirtualRV",
    githubHandle: "github.com/VirtualRV",
    resumeUrl: "/assets/Vikas_Rai_Resume.pdf",
    heroImage: "assets/images/hero-developer.jpg",
    heroBio: "Senior full stack and Azure cloud engineer with about 7 years of experience building and modernizing applications for commercial insurance, SaaS, digital commerce and education.",
    aboutBio: "Develops distributed .NET microservices, retrieval-augmented generation (RAG) assistants and AI agents for policy creation, renewals and pricing for global commercial insurers including AXA, Multistrat, and Chubb. Leads developers, automates releases and tunes high-concurrency systems."
  },

  stats: [
    { number: "7+", label: "Years of Experience" },
    { number: "75%", label: "Faster Policy Turnaround (GenAI)" },
    { number: "98%+", label: "Grounded RAG Accuracy" }
  ],

  socials: [
    { name: "/ LinkedIn", url: "https://linkedin.com/in/virtualvr", handle: "virtualvr" },
    { name: "/ GitHub", url: "https://github.com/VirtualRV", handle: "VirtualRV" },
    { name: "/ Email", url: "mailto:vikasrai704@gmail.com", handle: "vikasrai704@gmail.com" },
    { name: "/ Phone", url: "tel:+917011214746", handle: "+91 7011214746" }
  ],

  technicalSnapshot: {
    genai: [
      "Python", "FastAPI", "LangChain", "LangGraph", "Semantic Kernel",
      "Azure OpenAI (GPT-4o, GPT-4, GPT-4o-mini)", "Hugging Face Models & Embeddings",
      "Retrieval-Augmented Generation (RAG)", "Azure AI Search (Vector DB, BM25, Semantic Ranker)",
      "Azure Document Intelligence", "Agentic AI Tools", "Function/Tool Calling",
      "Prompt Engineering", "Claude API"
    ],
    backend: [
      "C#", ".NET Core", ".NET 5–8", ".NET Framework 4.6 / 4.7", "ASP.NET Core",
      "ASP.NET Web API", "MVC & Web Forms", "Entity Framework (EF) Core",
      "Node.js & Express.js", "REST & External APIs", "gRPC", "WebSockets & SignalR", "BFF"
    ],
    frontend: [
      "Angular (v14–21)", "React 18", "AngularJS", "Blazor Server/WASM",
      "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "RxJS",
      "Tailwind CSS", "PWAs & SPAs", "WCAG 2.1 AA Accessibility"
    ],
    cloudData: [
      "Azure App Service & Functions", "Service Bus, Event Grid & RabbitMQ",
      "Blob Storage & Key Vault", "Application Insights & Azure Monitor",
      "Docker & Kubernetes (AKS)", "GitHub Actions, Azure DevOps & Jenkins",
      "SQL Server (2014–2022) & T-SQL", "Azure Cosmos DB", "Elasticsearch",
      "PostgreSQL", "Redis Caching", "Microservices, CQRS, DDD & SOLID"
    ]
  },

  experience: [
    {
      company: "Sapiens",
      role: "Senior Software Engineer",
      period: "Nov 2022 – Oct 2026",
      location: "Gurugram, India",
      project: "Underwriting Workbench & Subscribe API",
      enterpriseAccounts: "AXA, Multistrat, and Chubb",
      highlights: [
        "Designed and customized Underwriting Workbench and Subscribe API features for AXA, Multistrat and Chubb. Translated underwriting, renewal, endorsement and rating rules into software requirements.",
        "Built microservices and external API integrations with C#, .NET 8, .NET Framework 4.6/4.7, Angular and Azure Functions. Used RabbitMQ for asynchronous messaging and SQL Server, Cosmos DB, Elasticsearch and Redis for data storage.",
        "Over 1.5 years, led Python development for the Create Policy Agent, Renewal Policy Agent and automated pricing and document generation. Used Azure OpenAI, RAG, Hugging Face models and Azure AI Search to cut standard submission turnaround by 75% and underwriting research time by 60%, with 98%+ grounded accuracy.",
        "Managed product upgrades and client branch merges, delivered user stories, resolved production defects, wrote technical specifications and unit-tested changes.",
        "Cut release times from 90 to under 20 minutes with GitHub Actions and Azure DevOps. Reduced P95 API latency from over 15 seconds to 1.1 seconds through asynchronous processing and SQL/Redis tuning. Mentored four developers and led P1/P2 incident resolution."
      ]
    },
    {
      company: "Publicis Sapient",
      role: "Associate Developer L2",
      period: "May 2022 – Nov 2022",
      location: "Noida, India",
      project: "Middy's Electrical B2B & B2C Omnichannel E-Commerce Platform",
      highlights: [
        "Delivered full-stack e-commerce capabilities for a major Australian electrical wholesaler supporting 100,000+ SKUs, complex B2B contractor account hierarchies, custom price books, credit limits, and branch inventory integration with Kentico CMS and ERP systems.",
        "Engineered asynchronous multi-tier contractor pricing recalculation using ASP.NET Core, Redis caching, and React 18 / Redux Toolkit optimistic UI updates, reducing recalculation latency from 2.2 seconds to under 300 ms and lifting checkout completion by 20%.",
        "Authored 150+ unit and integration tests achieving 90%+ code coverage (Jest, React Testing Library, xUnit, Moq) and implemented WCAG 2.1 AA accessibility standards across checkout and catalog components."
      ]
    },
    {
      company: "Zenesys Technologies",
      role: "Software Developer & Project Lead",
      period: "Oct 2020 – Apr 2022",
      location: "Noida, India",
      project: "LeadStorey AI | ISG ProBenchmark | Blazor/PWA & Enterprise Portals",
      highlights: [
        "Architected LeadStorey's unified omnichannel lead management platform aggregating WhatsApp and Meta inquiries. Integrated AI-driven speech-to-text voice-note transcription, automated extraction of contact details and customer intent, and smart lead routing to accelerate sales follow-up.",
        "Designed and built a multi-tenant enterprise pricing intelligence and benchmarking SaaS platform on .NET Core Web API, Angular, and Azure Cosmos DB with interactive analytical dashboards.",
        "Led a team of four developers delivering Blazor Server/WASM Progressive Web Apps (Hibousoft, 5storey) with offline capabilities and enterprise Umbraco/Kentico portals. Managed sprint planning, technical estimation, and client architecture walkthroughs."
      ]
    },
    {
      company: "Yoctel Pvt. Ltd.",
      role: ".NET Developer",
      period: "Nov 2019 – Oct 2020",
      location: "New Delhi, India",
      project: "SuccessCapsule | ScholarshipDekho | SIMS | DIPS Academy",
      highlights: [
        "Built core backend APIs and SQL Server schemas for SIMS online examination workflows, engineered to handle bursts of 50,000+ concurrent exam submissions with transactional integrity and automated result computation.",
        "Developed RESTful APIs (.NET Core Web API) and responsive interfaces (React, AngularJS) for candidate verification, scholarship portals, and secure reporting dashboards."
      ]
    }
  ],

  projects: [
    {
      id: "underwriting-workbench",
      title: "Underwriting Workbench & GenAI Agents",
      category: "InsurTech & Agentic AI",
      clientTag: "AXA, Multistrat, Chubb",
      description: "Commercial insurance Underwriting Workbench, Subscribe API, and Python-led Create Policy & Renewal Policy Agents powered by Azure OpenAI, RAG, Hugging Face, and Azure AI Search.",
      image: "assets/images/service-datacenter.jpg",
      tags: [".NET 8", "Python", "Azure OpenAI", "RAG & AI Search", "Angular", "RabbitMQ"],
      metrics: "75% Faster Turnaround • 98%+ Grounded Accuracy • P95 1.1s",
      liveUrl: "https://github.com/VirtualRV",
      githubUrl: "https://github.com/VirtualRV"
    },
    {
      id: "middys",
      title: "Middy's B2B & B2C E-Commerce",
      category: "Digital Commerce",
      clientTag: "Publicis Sapient",
      description: "Omnichannel platform for a major Australian electrical wholesaler supporting 100,000+ SKUs, B2B contractor hierarchies, custom price books, credit limits, and Kentico CMS/ERP integration.",
      image: "assets/images/project-lumin.jpg",
      tags: ["React 18", "ASP.NET Core", "Redis", "Redux Toolkit", "Kentico CMS"],
      metrics: "100,000+ SKUs • <300ms Pricing • +20% Checkout",
      liveUrl: "https://github.com/VirtualRV",
      githubUrl: "https://github.com/VirtualRV"
    },
    {
      id: "leadstorey",
      title: "LeadStorey AI Omnichannel Platform",
      category: "AI & SaaS Platforms",
      clientTag: "Zenesys Technologies",
      description: "Unified omnichannel lead management platform aggregating WhatsApp and Meta inquiries with AI speech-to-text voice-note transcription, contact/intent extraction, and smart lead routing.",
      image: "assets/images/service-coding.jpg",
      tags: ["Speech-to-Text AI", ".NET Core", "Smart Lead Routing", "WhatsApp & Meta"],
      metrics: "Omnichannel Aggregation • Automated Intent Extraction",
      liveUrl: "https://github.com/VirtualRV",
      githubUrl: "https://github.com/VirtualRV"
    },
    {
      id: "isg-probenchmark",
      title: "ISG ProBenchmark & Blazor PWAs",
      category: "Multi-Tenant SaaS & PWAs",
      clientTag: "Zenesys Technologies",
      description: "Multi-tenant enterprise pricing intelligence SaaS on .NET Core Web API, Angular, and Azure Cosmos DB, plus offline-capable Blazor Server/WASM PWAs (Hibousoft, 5storey) and Umbraco/Kentico portals.",
      image: "assets/images/project-techzo.jpg",
      tags: [".NET Core", "Angular", "Blazor WASM", "Azure Cosmos DB", "Umbraco"],
      metrics: "Multi-Tenant SaaS • Offline PWAs • 4-Dev Team Lead",
      liveUrl: "https://github.com/VirtualRV",
      githubUrl: "https://github.com/VirtualRV"
    }
  ],

  services: [
    {
      id: "01",
      title: "Generative AI & Agentic Workflows",
      description: "Build production RAG assistants and AI agents using Python, FastAPI, LangChain, LangGraph, Semantic Kernel, Azure OpenAI, Hugging Face, and Azure AI Search with 98%+ grounded accuracy.",
      image: "assets/images/service-datacenter.jpg"
    },
    {
      id: "02",
      title: ".NET Microservices & Backend APIs",
      description: "Architect distributed microservices, Subscribe APIs, BFFs, and event-driven systems using C#, .NET 8, ASP.NET Core, Node.js, RabbitMQ, Azure Service Bus, and gRPC/SignalR.",
      image: "assets/images/project-lumin.jpg"
    },
    {
      id: "03",
      title: "Modern Frontend & Accessible Web Apps",
      description: "Deliver high-performance SPAs and offline-capable PWAs with Angular (v14–21), React 18, Redux Toolkit, Blazor Server/WASM, Tailwind CSS, and WCAG 2.1 AA accessibility.",
      image: "assets/images/service-coding.jpg"
    },
    {
      id: "04",
      title: "Azure Cloud, DevOps & Performance Tuning",
      description: "Automate CI/CD pipelines with GitHub Actions, Azure DevOps, Docker, and AKS; tune SQL Server, Elasticsearch, Cosmos DB, PostgreSQL, and Redis to cut P95 latency and release times.",
      image: "assets/images/project-techzo.jpg"
    }
  ],

  process: [
    {
      step: "01",
      title: "Plan & Architect",
      description: "Translate business, underwriting, and pricing rules into Clean/Layered Architecture, CQRS, Domain-Driven Design (DDD), and event-driven microservice contracts."
    },
    {
      step: "02",
      title: "Build & Integrate AI",
      description: "Develop testable .NET 8 / Node.js APIs, Angular & React 18 frontends, and Python RAG / Agentic AI workflows with Azure OpenAI, Azure AI Search, and RabbitMQ."
    },
    {
      step: "03",
      title: "Automate & Tune",
      description: "Cut release cycles under 20 minutes via GitHub Actions and Azure DevOps Blue/Green pipelines, and reduce P95 latency through async processing and SQL/Redis tuning."
    }
  ],

  certifications: [
    { title: "Microsoft Certified: Azure AI Cloud Developer Associate", code: "AI-200 • ID 8CC56D497985206E", issuer: "Microsoft" },
    { title: "Microsoft Certified: Azure Fundamentals", code: "AZ-900", issuer: "Microsoft" },
    { title: "Foundations of Generative AI", code: "GEN AI", issuer: "Percipio" },
    { title: "Claude Developer Series", code: "Claude Code in Action & Claude API", issuer: "Anthropic" }
  ],

  honors: [
    { award: "Sapiens WOW Award", organization: "Sapiens" },
    { award: "Publicis Sapient Q2 Excellence Award", organization: "Publicis Sapient" },
    { award: "Zenesys Excellence Award", organization: "Zenesys Technologies" }
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Indira Gandhi National Open University (IGNOU), New Delhi",
      period: "2018 – 2020",
      score: "First Division (61%)"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Indira Gandhi National Open University (IGNOU), New Delhi",
      period: "2014 – 2018",
      score: "First Division (65%)"
    }
  ],

  partners: [
    "AXA", "Multistrat", "Chubb", "Sapiens",
    "Publicis Sapient", "Zenesys Technologies", "Yoctel Pvt. Ltd.", "Microsoft Azure"
  ],

  blogs: [
    {
      title: "Building Production Policy Agents & RAG Assistants with Azure OpenAI",
      category: "Generative AI",
      date: "Oct 2026",
      readTime: "7 min read",
      image: "assets/images/service-datacenter.jpg"
    },
    {
      title: "Cutting P95 API Latency from 15s to 1.1s with Async Processing & Redis",
      category: "Performance",
      date: "Aug 2026",
      readTime: "6 min read",
      image: "assets/images/service-coding.jpg"
    },
    {
      title: "Sub-300ms B2B Pricing & WCAG 2.1 AA Checkout in React 18 & .NET",
      category: "Full Stack",
      date: "Jun 2026",
      readTime: "5 min read",
      image: "assets/images/project-lumin.jpg"
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PortfolioData;
}
