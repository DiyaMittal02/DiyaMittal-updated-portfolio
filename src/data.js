import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export const personalInfo = {
    name: "Diya Mittal",
    role: "Computer Science Student & Developer",
    tagline: "Building immersive experiences & robust systems.",
    about: "I'm a final year Computer Science student at VIT Bhopal University with a passion for Game Development and Full Stack Engineering. From leading teams at Xbox Game Camp Asia to contributing to open source, I love solving complex problems and creating engaging digital experiences.",
    contact: {
        email: "mittaliya371@gmail.com",
        phone: "+91 8532006740",
        linkedin: "https://www.linkedin.com/in/diya-mittal-837939251/",
        github: "https://github.com/DiyaMittal02",
    }
};

export const education = [
    {
        school: "VIT Bhopal University",
        degree: "Bachelor of Technology in Computer Science",
        duration: "Sep 2022 – Sep 2026",
        location: "Bhopal, Madhya Pradesh"
    }
];

export const experience = [
    {
        company: "Xbox Game Camp Asia",
        role: "Selected Team Member (Top 4 teams in India)",
        duration: "Feb 2024 – May 2024",
        type: "Remote",
        description: [
            "Selected from 500+ applicants to lead the technical development of 'Sprits' Solace,' a puzzle-adventure game using Unity and C#.",
            "Orchestrated gameplay logic in an Agile environment, conducting weekly sprints and coordinating tasks to achieve 100% on-time delivery.",
            "Engineered a cohesive player experience by integrating 10+ unique narrative events."
        ]
    },
    {
        company: "GirlScript Summer of Code",
        role: "Open Source Contributor",
        duration: "Oct 2023 – Dec 2023",
        type: "Remote",
        description: [
            "Collaborated with distributed cross-functional teams to optimize frontend performance and fix UI/UX bugs.",
            "Utilized Git and GitHub for version control, managing merge conflicts, and submitting multiple Pull Requests."
        ]
    }
];

export const projects = [
    {
        title: "Adobe India Hackathon 2025",
        tech: ["Python", "PDF Analysis", "Automation"],
        date: "2025",
        description: [
            "Developed an advanced PDF analysis framework to extract hierarchical outlines and structural data from complex documents.",
            "Implemented automated parsing algorithms to handle varying PDF structures and formats efficiently.",
            "Created a robust solution for document processing and information retrieval challenges."
        ]
    },
    {
        title: "SwapReads",
        tech: ["Full Stack", "React", "Node.js"],
        date: "2024",
        description: [
            "Contributed to SwapReads.com, an online platform for book enthusiasts to connect and exchange books.",
            "Enhanced user experience by optimizing frontend components and ensuring responsive design.",
            "Collaborated with the open-source community during GSSoC'24 to implement new features and fix bugs."
        ]
    },
    {
        title: "Mini-Linkedin",
        tech: ["React", "JavaScript", "CSS"],
        date: "Recent",
        description: [
            "Built a functional clone of LinkedIn's core features using React.",
            "Implemented user interface components for posts, profiles, and networking interactions.",
            "Demonstrated proficiency in component-based architecture and state management."
        ]
    },
    {
        title: "Myntra Aura",
        tech: ["Python", "OpenCV", "scikit-learn", "Flask"],
        date: "October 2025",
        description: [
            "Developed a machine-learning model achieving 85% accuracy in analyzing skin undertones to suggest personalized clothing palettes.",
            "Implemented CNN feature extraction and color-space normalization, reducing lighting-based classification errors by 30%.",
            "Deployed via Flask web interface enabling selfie upload and instant recommendations."
        ]
    },
    {
        title: "Moot Court Simulator",
        tech: ["Node.js", "React", "MySQL", "WebSocket"],
        date: "January 2025",
        description: [
            "Developed a real-time multi-user simulation system replicating courtroom procedures for law students.",
            "Engineered session synchronization and timed role actions using WebSockets.",
            "Implemented a persistent state mechanism to maintain case flow during forced disconnect scenarios."
        ]
    },
    {
        title: "Lexi Track",
        tech: ["React", "PHP", "MySQL"],
        date: "November 2024",
        description: [
            "Designed and implemented Role-Based Access Control (RBAC) for 3 distinct user hierarchies.",
            "Developed RESTful APIs handling data validation and transaction integrity.",
            "Optimized MySQL queries and indexing, achieving ~40% faster search and retrieval."
        ]
    }
];

export const skills = {
    Languages: ["C++", "Python", "JavaScript", "SQL (MySQL)", "PHP", "HTML/CSS"],
    "Frameworks & Libraries": ["React.js", "Node.js", "Flask", "OpenCV", "Tailwind CSS"],
    "Developer Tools": ["Linux", "Git", "GitHub", "Docker", "Postman", "VS Code"],
    Concepts: ["Agile Methodologies", "REST APIs", "MVC Architecture", "CI/CD Pipelines", "RBAC"]
};

export const extracurricular = [
    {
        organization: "E-Cell IIT Bombay",
        role: "Marketing & Outreach Committee",
        duration: "Aug 2023 – Jan 2024",
        description: [
            "Supported event campaigns leading to 30% growth in workshop participation.",
            "Coordinated with student bodies to increase engagement and brand visibility."
        ]
    }
];
