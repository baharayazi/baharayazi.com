export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  /** Short context line, e.g. "Team lead · UVic Data Mining · Fall 2026". */
  meta?: string;
  description: string;
  /** Optional result or detail shown under the description. */
  highlight?: string;
  stack: string[];
  /** Public source link; leave out for private or course repositories. */
  href?: string;
}

export interface SkillCategory {
  label: string;
  skills: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details?: string[];
}

export interface ActivityItem {
  role: string;
  org: string;
  period: string;
  details?: string[];
}

export interface ActivityGroup {
  label: string;
  items: ActivityItem[];
}

export interface HelpCommand {
  command: string;
  description: string;
}

export interface WhoamiFact {
  label: string;
  value: string;
}

export interface ProfileData {
  meta: {
    title: string;
    description: string;
    canonicalUrl: string;
    prompt: string;
    windowTitle: string;
    ogImage: string;
  };
  whoami: {
    name: string;
    line1: string;
    line2: string;
    facts: WhoamiFact[];
    hint: string;
  };
  about: {
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
  };
  experience: ExperienceItem[];
  projects: {
    header: string;
    items: ProjectItem[];
    /** Optional extra line under the project list. */
    coursework?: string;
    footerText: string;
    githubUrl: string;
  };
  research: {
    header: string;
    title: string;
    period: string;
    bullets: string[];
    interests: string;
  };
  skills: SkillCategory[];
  education: EducationItem[];
  activities: ActivityGroup[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
  cv: {
    text: string;
    href: string;
  };
  ls: string[];
  help: HelpCommand[];
  aliases: string;
  notFound: (input: string) => string;
}

export const profile: ProfileData = {
  meta: {
    title: 'Bahar Ayazi — Software engineer and MASc researcher',
    description:
      'Bahar Ayazi is a software engineer and MASc student in Computer Engineering at the University of Victoria, applying machine learning to anomaly detection and security after 3+ years of building reliable software in industry.',
    canonicalUrl: 'https://baharayazi.com/',
    prompt: 'bahar@baharayazi.com:~$',
    windowTitle: 'bahar@baharayazi.com',
    ogImage: '/og-image.png',
  },
  whoami: {
    name: 'Bahar Ayazi',
    line1: 'Software engineer · MASc student in Computer Engineering at the University of Victoria',
    line2:
      'Building reliable software for 3+ years, now learning how machine learning can spot anomalies and keep systems secure.',
    facts: [
      { label: 'role', value: 'Software engineer, 3+ years in industry' },
      { label: 'study', value: 'MASc Computer Engineering · University of Victoria' },
      { label: 'research', value: 'Security of a robotic cell · ACIS Lab' },
      { label: 'exploring', value: 'Machine learning · anomaly & fraud detection · security' },
      { label: 'shipped', value: 'APIs at 1.2M+ requests/day · banking middleware · payments' },
      { label: 'based', value: 'Victoria, BC, Canada' },
    ],
    hint: 'Type help, or tap a command below.',
  },
  about: {
    paragraph1:
      'I am a software engineer with 3+ years of experience building reliable backend systems, APIs and data pipelines, now an MASc student in Computer Engineering at the University of Victoria.',
    paragraph2:
      'In industry I optimized slow APIs and databases, automated manual financial workflows, and integrated new platforms with legacy systems. In my research and coursework I apply machine learning to anomaly and fraud detection, with a focus on reproducible, well-tested pipelines.',
    paragraph3:
      'I love stepping into new fields: right now that means machine learning, security and robotic systems. I also lead technology at UVEC, the UVic Entrepreneurship Club, and I enjoy working with product, business and data teams to turn requirements into practical solutions.',
  },
  experience: [
    {
      role: 'Software Engineer',
      company: 'Dotin',
      period: 'Sep 2025 – Jul 2026',
      bullets: [
        'Developed application-layer services and internal APIs for a middleware platform supporting infrastructure operations in a large-scale banking environment, integrating Kafka, Redis, Consul, ZooKeeper, ActiveMQ and Elasticsearch.',
        'Investigated legacy architecture and infrastructure tools, identified maintainability and scalability limitations, and refactored components into a modular structure.',
        'Worked on security-sensitive banking infrastructure involving access control, authentication, auditability and reliability.',
        'Independently learned unfamiliar infrastructure technologies and built custom components when existing packages did not meet project requirements.',
        "Translated infrastructure-team requirements and workflow gaps into features; reviewed backend and frontend code and performed end-to-end testing from the perspective of the platform's technical users.",
      ],
    },
    {
      role: 'Back-End Developer',
      company: 'ActiveCleaners',
      period: 'Nov 2024 – Sep 2025',
      bullets: [
        'Developed data-driven backend workflows for service estimation, pricing, scheduling, provider assignment and order management on a platform combining online laundry and on-site cleaning.',
        'Designed logic that combines service type, item characteristics, duration, location, provider availability and capabilities to support estimation and assignment decisions.',
        'Designed a concurrency-safe shared wallet and payment architecture connecting a new Django application with a legacy .NET application across separate databases.',
        'Reverse-engineered business rules from the legacy .NET application and reimplemented them in Python/Django while preserving data integrity.',
        'Worked with product and engineering stakeholders to evaluate alternative solutions, identify edge cases, race conditions and data consistency risks, and design extensible workflows.',
      ],
    },
    {
      role: 'Back-End Developer (Remote, Contract)',
      company: 'Tradido',
      period: 'Mar 2024 – Nov 2024',
      bullets: [
        'Developed backend APIs for a real-time cryptocurrency social platform with high-frequency market-data flows and performance-sensitive endpoints.',
        'Translated product requirements into backend workflows and scalable API designs, balancing performance and user experience.',
        'Proposed and shipped a lightweight keyword-based search to meet an immediate product need while keeping a migration path to Elasticsearch.',
        'Contributed to migrating a monolithic application toward microservices in a high-concurrency environment.',
        'Proactively identified product improvements and implemented new features with stakeholders.',
      ],
    },
    {
      role: 'Back-End Developer',
      company: 'SnappCarfix',
      period: 'Jan 2023 – Nov 2024',
      bullets: [
        'Developed and maintained backend services across B2B, B2C, service-center and agent-facing products handling over 1.2 million API requests per day.',
        'Optimized a product-inventory API whose response time could reach several minutes, using caching, query optimization and targeted SQL to bring it into the millisecond range in production.',
        'Designed and implemented an automated refund workflow with business-rule validation, payment-gateway integration and concurrency safeguards against duplicate refunds, cutting processing time from about one week to 24–72 hours and removing the manual process through a staged rollout.',
        'Collaborated with BI specialists on complex SQL and reporting requirements, validating data logic against backend business rules.',
        'Built asynchronous synchronization services with Celery and improved authentication mechanisms and backend reliability.',
        'Collaborated with frontend developers and product designers on user flows and API structures.',
        'Mentored junior backend developers through onboarding, code reviews and technical guidance.',
      ],
    },
  ],
  projects: {
    header: 'Selected projects',
    items: [
      {
        title: 'RAFE: Reliability-Aware Fraud Evidence Fusion',
        meta: 'Team lead (4 members) · UVic Data Mining · Fall 2026',
        description:
          'A multi-agent fraud detector that splits each transaction into transaction, identity and behavioral feature sub-spaces, scores each with a lightweight agent, and fuses the scores with validation-measured reliability weights; agents with no evidence for a transaction do not vote. Built end to end on 590K IEEE-CIS transactions with a leakage-free chronological split, and fully reproducible from a fresh clone.',
        highlight:
          'Matched a centralized XGBoost baseline (PR-AUC 0.521 vs 0.517) at 2.8 ms per transaction, and improved PR-AUC by 20% (0.230 vs 0.192) on the 79% of transactions that lack identity data.',
        stack: ['Python', 'scikit-learn', 'XGBoost', 'pandas', 'pytest', 'uv'],
      },
      {
        title: 'Blockchain projects',
        meta: 'ECE 519C · Fall 2026',
        description:
          'A vanity address generator, proof-of-work mining and a 3-node P2P network, plus Campus Cafe smart contracts deployed to the Sepolia testnet and tested with Foundry.',
        stack: ['Python', 'Solidity', 'Foundry', 'Ethereum'],
      },
      {
        title: 'Firewall and IDS projects',
        meta: 'ECE 519B · Fall 2026',
        description:
          'Built and tested firewall ACLs across Staff, DMZ and Outside zones, and built an intrusion detection system with Snort 3.',
        stack: ['Cisco Packet Tracer', 'Snort 3'],
      },
      {
        title: 'Paper2Slides',
        description:
          'A multi-agent system that turns research-paper PDFs into editable PowerPoint presentations, with agents for reading, narrative planning, slide writing, figure matching and factual review. Runs on a local model through Ollama.',
        stack: ['Python', 'FastAPI', 'Ollama', 'PyMuPDF'],
        href: 'https://github.com/baharayazi/Paper2Slides',
      },
      {
        title: 'CrediChain',
        description:
          'A B2B credit and charging system with race-condition-safe wallets, atomic transactions, audit logging, and concurrency tests for parallel charges.',
        stack: ['Django', 'DRF', 'MySQL', 'pytest'],
        href: 'https://github.com/baharayazi/credichain',
      },
      {
        title: 'ZooTask',
        description:
          'A controlled REST API for working with ZooKeeper instead of giving teams direct cluster access, with thread-safe connection pooling and a modular design for adding other services.',
        stack: ['Django', 'DRF', 'Kazoo', 'ZooKeeper', 'Docker'],
        href: 'https://github.com/baharayazi/zootask',
      },
      {
        title: 'Task Manager Microservices',
        description:
          'An event-driven task system: a Django REST API publishes task events to Kafka, and a Node.js service consumes them for notifications.',
        stack: ['Django', 'PostgreSQL', 'Kafka', 'Node.js', 'Docker'],
        href: 'https://github.com/baharayazi/task-manager',
      },
    ],
    footerText: 'More on github.com/baharayazi.',
    githubUrl: 'https://github.com/baharayazi',
  },
  research: {
    header: 'MASc research · ACIS Laboratories, University of Victoria',
    title: 'Security of a robotic cell',
    period: 'Fall 2026 – present',
    bullets: [
      'Working on the security component of a lab robotic cell, collecting data on its normal operating behavior to detect abnormal or unsafe behavior.',
      'Designing the approach to generalize to other systems beyond the robotic cell.',
    ],
    interests:
      'machine learning for anomaly and fraud detection, security, distributed systems, and whatever turns out to be interesting along the way.',
  },
  skills: [
    { label: 'Languages', skills: 'Python, SQL' },
    { label: 'Frameworks', skills: 'Django, Flask, FastAPI' },
    {
      label: 'ML & data',
      skills: 'scikit-learn, XGBoost, Pandas, NumPy, logistic regression, k-NN, neural networks',
    },
    {
      label: 'Messaging',
      skills: 'Kafka, Redis, ZooKeeper, Consul, ActiveMQ, Elasticsearch, Celery',
    },
    { label: 'Databases', skills: 'PostgreSQL, MySQL, MSSQL' },
    { label: 'DevOps', skills: 'Docker, Linux, Git, GitHub, GitLab CI/CD, uv' },
    { label: 'Security', skills: 'JWT, OAuth2, OpenID Connect, LDAP' },
    {
      label: 'Networks',
      skills: 'Firewall ACLs, NAT, network zones, Snort 3 IDS, Cisco Packet Tracer',
    },
    {
      label: 'Blockchain',
      skills: 'Solidity, Ethereum (Sepolia), proof-of-work, UTXO, P2P networks',
    },
    { label: 'Testing', skills: 'Pytest, Foundry, performance testing, end-to-end testing' },
    { label: 'Spoken', skills: 'English (C1 / IELTS 7.0), Persian (native)' },
  ],
  education: [
    {
      degree: 'MASc, Computer Engineering',
      institution: 'University of Victoria',
      period: 'Sep 2026 – present',
      details: [
        'Co-supervised by Dr. Ardeshir Shojaeinasab and Dr. Homayoun Najjaran',
        'Coursework: Data Mining, Firewalls and Intrusion Prevention, Blockchain',
        'Spring 2027: Systems for Massive Datasets, Deep Reinforcement Learning',
      ],
    },
    {
      degree: 'BSc, Mechanical Engineering (Biosystems)',
      institution: 'Isfahan University of Technology',
      period: '2018 – 2022',
      details: [
        'Relevant coursework: Fundamentals of Computer Engineering (A), Engineering Mathematics (A+), Numerical Methods (A)',
      ],
    },
  ],
  activities: [
    {
      label: 'Teaching',
      items: [
        {
          role: 'Teaching Assistant (Instructor), MECH 458/554 Mechatronics',
          org: 'Department of Mechanical Engineering, University of Victoria',
          period: 'Jan – Apr 2027 (incoming)',
        },
        {
          role: 'Academic Assistant (CBTF)',
          org: 'Department of Computer Science, University of Victoria',
          period: 'Jan – Apr 2027 (incoming)',
        },
        {
          role: 'Marker, ECE 250 (Electric Circuits I)',
          org: 'Department of Electrical and Computer Engineering, University of Victoria',
          period: 'Fall 2026',
        },
      ],
    },
    {
      label: 'Leadership & volunteering',
      items: [
        {
          role: 'AI & Tech Director',
          org: 'UVEC, the University of Victoria Entrepreneurship Club',
          period: 'Nov 2026 – present',
          details: ['Lead the club’s website, technology and events, including a redesign of uvec.ca.'],
        },
        {
          role: 'Robotics Competition Judge',
          org: 'Esquimalt High School',
          period: 'Dec 2026',
        },
        {
          role: 'Volunteer, Google DevFest Surrey 2026',
          org: 'GDG Surrey, BCIT Burnaby',
          period: 'Nov 2026',
        },
      ],
    },
  ],
  contact: {
    email: 'bahar@baharayazi.com',
    linkedin: 'https://www.linkedin.com/in/baharayazi',
    github: 'https://github.com/baharayazi',
  },
  cv: {
    text: 'Download my CV (PDF)',
    href: '/cv.pdf',
  },
  ls: [
    'about',
    'experience',
    'projects',
    'research',
    'skills',
    'education',
    'activities',
    'contact',
    'cv.pdf',
    'bahar.txt',
  ],
  help: [
    { command: 'whoami', description: 'Who I am, in one screen' },
    { command: 'about', description: 'Background and current direction' },
    { command: 'experience', description: 'Work history and key achievements' },
    { command: 'projects', description: 'Research, course and GitHub projects' },
    { command: 'research', description: 'What I am exploring in my MASc' },
    { command: 'skills', description: 'Languages, frameworks, systems and tooling' },
    { command: 'education', description: 'Degrees and coursework' },
    { command: 'activities', description: 'Teaching, leadership and volunteering' },
    { command: 'contact', description: 'Email, GitHub and LinkedIn' },
    { command: 'cv', description: 'Download my CV' },
    { command: 'quick', description: 'Everything on one readable page, no typing' },
    { command: 'game', description: 'Anomaly Hunter: catch the attacks in a live log' },
    { command: 'ls', description: 'List the sections' },
    { command: 'sound', description: 'Turn sound effects on or off' },
    { command: 'theme', description: 'Switch between dark and light' },
    { command: 'clear', description: 'Clear the screen' },
    { command: 'help', description: 'Show this list' },
  ],
  aliases:
    'resume → cv, work/jobs → experience, email/links/github/linkedin → contact, ?/man → help, info → whoami, teaching/leadership → activities, gui/tldr → quick, play → game. cd, cat and open work too (try: cat about). Share a section with a link like baharayazi.com/?cmd=projects.',
  notFound: (input: string) => {
    const truncated = input.length > 40 ? input.slice(0, 40) + '...' : input;
    return `command not found: ${truncated}. Type help for the list.`;
  },
};
