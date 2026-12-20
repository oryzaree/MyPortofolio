import asahLogo from '../assets/asah-logo.jpg';
import javateknoLogo from '../assets/javatekno-logo.png';

export const experiences = [
  {
    id: 1,
    title: "AI Full Stack Developer",
    organization: "Asah led by Dicoding Supported by GoTo",
    logo: asahLogo,
    logoBg: "bg-white p-1",
    date: "18 August 2026 – Present",
    mode: "Online – Independent Study Program",
    type: "Training",
    highlights: [
      "Following a structured, industry-oriented curriculum in web development and AI integration, covering JavaScript, React, back-end development, and AI-powered web applications.",
      "Working through project-based assignments with expert code review, including a team capstone project for portfolio development."
    ],
    badges: ["JavaScript", "React", "Back-End", "AI Integration"]
  },
  {
    id: 2,
    title: "Web Developer Intern",
    organization: "Javatekno Mitra Solusi",
    logo: javateknoLogo,
    logoBg: "bg-white p-1.5",
    date: "3 August 2026 – Present",
    type: "Training",
    highlights: [
      "Contributing to full-stack development of TEMPATIN, a Laravel-based boarding house platform, implementing Blade UI views and backend features.",
      "Collaborating through Git in a team workflow, integrating features across UI and backend and resolving merge conflicts."
    ],
    badges: ["Laravel", "PHP", "Blade UI", "Git"]
  }
];
