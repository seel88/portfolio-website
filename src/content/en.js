export default {
  pageTitle: 'Aseel Bawazir, software engineering',
  skipLink: 'Skip to content',

  header: {
    name: 'Aseel Bawazir',
    menu: 'Main menu',
    guide: 'Page sections',
    sections: [
      { id: 'about', label: 'About' },
      { id: 'projects', label: 'Projects' },
      { id: 'timeline', label: 'Experience' },
      { id: 'skills', label: 'Skills' },
      { id: 'contact', label: 'Contact' },
    ],
    otherLanguage: 'العربية',
    otherLanguageCode: 'ar',
    useDark: 'Use dark theme',
    useLight: 'Use light theme',
  },

  hero: {
    title: "I'm Aseel Bawazir, a senior software engineering student at KFUPM.",
    intro:
      "I work on databases, back-end services, interfaces and testing, and I am taking KFUPM's Cybersecurity and Blockchain concentration (CX). In summer 2026, a teammate and I built a production tracking system during my internship at a battery manufacturer, from gathering requirements to the final presentation. I also lead the finance committee of the Tuwaiq Club at KFUPM and have training in fintech and financial accounting.",
    resume: 'Download resume',
    resumeNote: '(PDF)',
    email: 'Email me',
    toolsHint: 'Pick an icon to see where I used it.',
    tools: {
      react: { name: 'React', use: 'The MEBCO operator, team leader and supervisor screens, and my portfolio.' },
      vite: { name: 'Vite', use: 'Runs and builds the MEBCO front end and my portfolio.' },
      tailwind: { name: 'Tailwind CSS', use: 'Styles the MEBCO screens and my portfolio.' },
      javascript: { name: 'JavaScript', use: 'The code behind the MEBCO screens and my portfolio.' },
      csharp: { name: 'C#', use: 'The MEBCO back end, including the service that groups similar downtime causes.' },
      api: { name: 'ASP.NET Core Web API', use: 'About 50 endpoints for the MEBCO system. I wrote most of them.' },
      sql: { name: 'SQL Server', use: 'A 23-table database for MEBCO that I designed with my teammate.' },
    },
  },

  projects: {
    title: 'Projects',
    mebco: {
      title: 'Production downtime tracking at MEBCO',
      summary:
        'Middle East Battery Company (MEBCO) kept manual records of machine downtime and hourly output across three production areas. My teammate and I built a web system to replace them, with separate screens for operators, team leaders and supervisors.',
      stack: 'React, Vite, Tailwind CSS, ASP.NET Core Web API (C#), Entity Framework Core, SQL Server, JWT',
      facts: [
        { value: '2', label: 'developers, from requirements to final presentation' },
        { value: '50', label: 'or so API endpoints, each tested by hand' },
        { value: '23', label: 'database tables, with edit history kept for key records' },
      ],
      detailsLabel: 'Read how we built it',
      details: [
        {
          title: 'My part',
          body: 'We shared the requirements work and the database design. I wrote most of the API, tested it against about 50 documented cases, and connected the React screens to it for three roles. I also built the service that groups similar downtime causes, so a supervisor can approve them together.',
        },
        {
          title: 'Keeping history',
          body: 'SQL Server system-versioned tables store earlier versions of key records automatically, so an edit never erases what was there before.',
        },
        {
          title: 'Changes after feedback',
          body: 'We added a clear editing state, editing inside the records table, a version history for each record, and a way for a team leader to unlock a shared device without signing the operator out.',
        },
        {
          title: 'What I would change',
          body: "We built the first screens on mock data that didn't quite match the finished API, and that caused integration bugs. Next time I would agree on the API contract before either side starts.",
        },
      ],
    },
    compass: {
      title: 'SWE Compass, a student portal',
      summary:
        'A prototype portal for software engineering students at KFUPM, with a dashboard, a course roadmap and a resource library. It was the team project for our Web Engineering course in spring 2026. I led the team of five, and my work included the login page and the rules for which pages students, moderators and admins can open.',
      stack: 'React, TypeScript, Vite, Tailwind CSS. My teammates wrote the back end.',
      code: 'See the team code on GitHub',
    },
    registry: {
      title: 'Academic credential registry',
      summary:
        "A web app that checks whether an academic credential is genuine. It recalculates the credential's hash, compares it with the record in a smart contract on Sepolia, an Ethereum test network, and checks the registrar's signature. It was a group project at KFUPM in December 2026 and uses demo data.",
      stack: 'Solidity, Ethereum (Sepolia), JavaScript, ethers.js',
      code: 'See the group code on GitHub',
    },
    portfolio: {
      title: 'Portfolio',
      note: '(This site)',
      summary:
        'A single page in English and Arabic, with a right-to-left layout for Arabic and a light and a dark theme. All the text sits in one file per language, so new projects are easy to add.',
      stack: 'React, Vite, Tailwind CSS',
      code: 'See the code on GitHub',
    },
  },

  timeline: {
    title: 'Experience and education',
    items: [
      {
        icon: 'school',
        title: 'BSc in Software Engineering, senior year',
        place: 'KFUPM, Dhahran',
        note: "Now taking the Cybersecurity and Blockchain concentration (CX). GPA 3.2+ out of 4.0. Dean's List and honors in several semesters.",
        start: '2022-08',
        end: null,
        dates: 'Aug 2022 to present',
      },
      {
        icon: 'code',
        title: 'Web Development Bootcamp',
        place: 'KFUPM, Dhahran',
        note: 'A 12-hour workshop. I built a site with HTML5, CSS3 and JavaScript and put it on Netlify.',
        start: '2024-11',
        end: '2024-11',
        dates: 'Nov 2024',
      },
      {
        icon: 'work',
        title: 'Software Engineer Intern',
        place: 'MEBCO, Dammam',
        note: 'Summer training in the Manufacturing department, using Scrum.',
        start: '2026-06',
        end: '2026-08',
        dates: 'Jun to Aug 2026',
      },
      {
        icon: 'team',
        title: 'Finance Committee Leader',
        place: 'Tuwaiq Club, KFUPM',
        note: null,
        start: '2026-09',
        end: null,
        dates: 'Sep 2026 to present',
      },
    ],
  },

  skills: {
    title: 'Skills',
    groups: [
      { icon: 'languages', title: 'Languages', items: 'C#, Java, JavaScript, SQL, HTML5, CSS3' },
      {
        icon: 'tools',
        title: 'Frameworks and tools',
        items: 'ASP.NET Core, EF Core, Node.js, Express.js, React, Vite, Tailwind CSS',
      },
      { icon: 'databases', title: 'Databases', items: 'SQL Server, relational schema design, BCNF normalization' },
      {
        icon: 'security',
        title: 'Security and testing',
        items: 'Software testing, fuzzing, cryptography (RSA, block ciphers), network security',
      },
      { icon: 'network', title: 'Networking', items: 'TCP/IP protocols, subnetting' },
      {
        icon: 'practices',
        title: 'Project practices',
        items: 'Agile, Scrum, requirements elicitation, technical writing',
      },
    ],
    certificatesTitle: 'Certificates',
    certificates: [
      { name: 'Fintech Summer Sessions 25', issuer: 'Fintech Saudi' },
      { name: 'Introduction to Financial Accounting', issuer: 'Great Learning Academy' },
      { name: 'Principles and Basics of Community Work', issuer: 'Al Fozan Academy, KFUPM' },
      { name: 'Build Your First App With Replit', issuer: 'Tuwaiq Academy' },
    ],
    spokenTitle: 'Spoken languages',
    spoken: 'Arabic (native) and English (fluent)',
  },

  contact: {
    title: 'Hiring a junior full-stack developer? Write to me.',
    copy: 'Copy email',
    copied: 'Copied',
    place: 'Jeddah, Saudi Arabia',
  },
}
