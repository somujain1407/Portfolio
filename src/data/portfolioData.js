import React from 'react';

export const personalInfo = {
  name: "Somya Jain",
  title: "Full Stack Developer · MERN Stack Developer",
  location: "Gwalior, Madhya Pradesh, India",
  email: "jainmuskaan1407@gmail.com",
  linkedIn: "https://linkedin.com/in/somya-jain14",
  github: "https://github.com/somujain1407",
  resume: "/resume.pdf"
};

export const heroData = {
  roles: [
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js Enthusiast",
    "Node.js Backend Developer",
    "Building Scalable Web Apps"
  ],
  bio: "Crafting scalable web experiences with React, Node.js & MongoDB. Turning complex problems into clean, performant code.",
  stats: [
    { value: "2+", label: "Years Experience" },
    { value: "4+", label: "Projects Built" },
    { value: "3", label: "Certifications" }
  ]
};

export const aboutData = {
  paragraphs: [
    "I'm Somya Jain, a passionate Full Stack Developer currently pursuing my MCA from Madhav Institute of Technology and Science, Gwalior.",
    "I specialize in building scalable MERN stack applications — from designing RESTful APIs and JWT-secured backends to crafting pixel-perfect, responsive frontends with React.js and Tailwind CSS.",
    "I've had the opportunity to intern at Zint Institute and Coraline Solution Inc., where I contributed to real-world production applications and sharpened my skills in Agile teams.",
    "When I'm not coding, I'm exploring new technologies, solving DSA problems, or building side projects that challenge my thinking."
  ],
  infoPills: [
    { icon: "📍", text: "Gwalior, India" },
    { icon: "🎓", text: "MCA (2025–2027)" },
    { icon: "💼", text: "Open to Opportunities", badge: true },
    { icon: "⚡", text: "Fun fact: Built an IPL prediction game!" }
  ]
};

export const skillsData = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript (ES6+)", icon: "devicon-javascript-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
      { name: "HTML5", icon: "devicon-html5-plain colored" },
      { name: "CSS3", icon: "devicon-css3-plain colored" }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: "devicon-react-original colored" },
      { name: "Next.js", icon: "devicon-nextjs-original" },
      { name: "Redux Toolkit", icon: "devicon-redux-original colored" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
      { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
      { name: "Framer Motion", icon: "devicon-framer-original" }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: "devicon-nodejs-plain colored" },
      { name: "Express.js", icon: "devicon-express-original" },
      { name: "REST APIs", icon: "" },
      { name: "JWT Auth", icon: "" }
    ]
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
      { name: "Mongoose", icon: "" },
      { name: "MySQL", icon: "devicon-mysql-plain colored" }
    ]
  },
  {
    category: "Tools & DevOps",
    skills: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Docker", icon: "devicon-docker-plain colored" },
      { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
      { name: "Postman", icon: "devicon-postman-plain colored" },
      { name: "Vercel", icon: "devicon-vercel-original" },
      { name: "VS Code", icon: "devicon-vscode-plain colored" }
    ]
  }
];

export const experienceData = [
  {
    role: "Full Stack Web Developer Intern",
    company: "Coraline Solution Inc.",
    duration: "Jun 2025 – Aug 2025",
    points: [
      "Developed responsive frontend interfaces using React.js",
      "Built backend APIs with Node.js and Express.js (secure CRUD)",
      "Integrated MongoDB for efficient data management",
      "Worked in Agile development environment"
    ]
  },
  {
    role: "Full Stack Web Developer Intern",
    company: "Zint Institute",
    duration: "Jul 2024 – Jul 2025",
    points: [
      "Developed 3+ scalable MERN stack web applications",
      "Implemented JWT-based authentication systems",
      "Built 15+ responsive UI components (React + Tailwind CSS)",
      "Optimized MongoDB queries → ~25% performance improvement",
      "RESTful API design & Git-based team workflows"
    ]
  }
];

export const projectsData = [
  {
    title: "PromptWars Venue Assistant",
    description: "AI-powered venue recommendation platform with real-time search and event management.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/somujain1407/promptwars-venue-assistant",
    live: "https://promptwars-venue-assistant.vercel.app",
    featured: true
  },
  {
    title: "Smart Event Booking System",
    description: "Secure full-stack event booking platform with JWT auth and RESTful APIs.",
    tech: ["MERN", "JWT", "REST APIs"],
    github: "https://github.com/somujain1407/Smart_Event_Booking",
    live: "",
    featured: false
  },
  {
    title: "Pastebin Lite",
    description: "Code-sharing platform with unique URL generation for snippet storage.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/somujain1407/Pastebin-lite",
    live: "",
    featured: false
  },
  {
    title: "IPL Akinator",
    description: "Interactive IPL player prediction game with decision-based logic.",
    tech: ["React.js", "JavaScript"],
    github: "https://github.com/somujain1407/ipl-akinator",
    live: "",
    featured: false
  }
];

export const certificationsData = [
  {
    title: "Full Stack Web Development Internship",
    issuer: "Zint Institute",
    icon: "🏅"
  },
  {
    title: "Full Stack Web Development Internship",
    issuer: "Coraline Solution Inc.",
    icon: "🏅"
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia (Forage)",
    icon: "🏅"
  }
];

export const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Madhav Institute of Technology and Science, Gwalior",
    duration: "2025 – 2027 | Currently Pursuing",
    icon: "🎓"
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    institution: "Govt. Kamla Raja Girls P.G. Autonomous College, Gwalior",
    duration: "2022 – 2025 | CGPA: 7.12",
    icon: "🎓"
  }
];
