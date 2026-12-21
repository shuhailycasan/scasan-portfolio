import php from '@/assets/logos/php-original.svg';
import python from '@/assets/logos/python-original.svg';
import javascript from '@/assets/logos/javascript-original.svg';
import java from '@/assets/logos/java-original.svg';
import cplusplus from '@/assets/logos/cplusplus-original.svg';
import mysql from '@/assets/logos/mysql-original.svg';
import sqlite from '@/assets/logos/sqlite-original.svg';
import laravel from '@/assets/logos/laravel-original.svg';
import vuejs from '@/assets/logos/vuejs-original.svg';
import react from '@/assets/logos/react-original.svg';
import nodejs from '@/assets/logos/nodejs-original.svg';
import aws from '@/assets/logos/amazonwebservices-original.svg';
import sweldomo from '@/assets/logos/sweldomo.png';
import pixel8 from '@/assets/logos/pixel8.png';

export const profile = {
  name: 'Shuhaily Casan',
  location: 'Legazpi, Bicol Region, Philippines',
  email: 'shuhailycasan@gmail.com',
  linkedin: 'https://linkedin.com/in/shuhailycasan',
  github: 'https://github.com/shuhailycasan',
  summary:
    'I build reliable backend services and clean web interfaces, with a growing focus on local AI and developer tooling. Based in Legazpi, Philippines.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const roles = ['Software Developer', 'Laravel & Vue Builder', 'AI Tooling Explorer'];

export const aboutParagraphs = [
  "I'm a software developer with hands-on experience building and maintaining Laravel-based platforms using PHP, JavaScript/jQuery, and MySQL. I've worked on HR and payroll systems, integrated cloud storage and browser-based facial recognition, and introduced AI-assisted workflows to streamline development.",
  "I enjoy solving practical problems, collaborating with teams, and sharing what I learn. I'm currently exploring local LLMs, RAG, and AI agents.",
];

export const experience = [
  {
    role: 'Software Developer',
    company: 'SweldoMo Software, Inc.',
    date: 'Jun 2025 — Present',
    location: 'Philippines',
    logo: sweldomo,
    points: [
      'Developed and maintained Laravel-based backend services and web interfaces using PHP, JavaScript/jQuery, and MySQL for core HR and payroll features.',
      'Implemented payroll computation rules, Daily Time Record (DTR) processing, and employee shift scheduling for different employer requirements.',
      'Integrated AWS S3 and MediaPipe Face Landmarker for cloud media storage and browser-based facial recognition in attendance verification.',
      'Introduced AI-assisted engineering workflows through Model Context Protocol (MCP) server integration, automating repetitive tasks.',
    ],
  },
  {
    role: 'Back-End Developer (OJT)',
    company: 'Pixel8 Web Solutions & Consultancy, Inc.',
    date: 'Jun 2023 — Aug 2023',
    location: 'Legazpi, Philippines',
    logo: pixel8,
    points: [
      'Supported back-end development through coding, debugging, and collaborative problem-solving on team projects.',
      'Mentored fellow OJT participants and shared technical knowledge within the team.',
    ],
  },
];

export const projects = [
  {
    name: 'Tabitha',
    tag: 'Local AI Hackathon · 2026',
    description:
      'A local AI app that lets teachers ask questions about Excel-based data through a chat interface on a local network. Powered by MiniCPM5-2B via llama.cpp — no cloud or API keys required.',
    links: [{ label: 'GitHub', href: 'https://github.com/shuhailycasan/tabitha' }],
  },
  {
    name: 'UNIPINS',
    tag: 'Campus Merchandise Marketplace · Live',
    description:
      'A university merchandise marketplace giving student organizations dedicated storefronts to sell merch. Live at unipins.app and currently used by school orgs, with product sorting, new/popular/low-stock indicators, and inventory and order management.',
    links: [{ label: 'Live Site', href: 'https://unipins.app/' }],
  },
  {
    name: 'Starfine Jewelry Inventory',
    tag: 'Inventory System · Laravel Livewire',
    description:
      'An inventory system for Starfine Jewelry built with Laravel Livewire, Breeze, Tailwind CSS, and Spatie to manage stock and product records.',
    links: [{ label: 'GitHub', href: 'https://github.com/shuhailycasan/starfine-jewelry-inventory' }],
  },
  {
    name: 'Bob Devkit',
    tag: 'AI Developer Tooling · Python',
    description:
      'Terminal-native AI skills installable into agents like IBM Bob, Claude Code, Cursor, and Devin. Includes a framework upgrade risk analyzer, a git-diff change impact analyzer, and a localhost PR preview workflow. Built with a team.',
    links: [
      { label: 'GitHub', href: 'https://github.com/mrgonzales-dev/bobdevkit' },
      { label: 'Live Site', href: 'https://bobdevkit.vercel.app' },
    ],
  },
  {
    name: 'Sagotly AI',
    tag: 'AI Customer Support',
    status: 'In Progress',
    description:
      "An AI customer-support agent for Philippine SMEs. It answers Messenger inquiries in Tagalog, Taglish, or English using the business's knowledge base, drafts replies when unsure, and lets staff take over from an inbox and insights dashboard.",
    note: 'Private repository · Laravel, Inertia, Vue 3, Tailwind',
    links: [],
  },
];

export const skillGroups = [
  {
    title: 'Languages & Databases',
    icon: 'Code2',
    items: [
      { name: 'PHP', logo: php },
      { name: 'Python', logo: python },
      { name: 'JavaScript', logo: javascript },
      { name: 'Java', logo: java },
      { name: 'C++', logo: cplusplus },
      { name: 'MySQL', logo: mysql },
      { name: 'SQLite', logo: sqlite },
    ],
  },
  {
    title: 'Frameworks & Runtime',
    icon: 'Server',
    items: [
      { name: 'Laravel', logo: laravel },
      { name: 'Vue.js', logo: vuejs },
      { name: 'React', logo: react },
      { name: 'Node.js', logo: nodejs },
    ],
  },
  {
    title: 'AI Engineering',
    icon: 'Brain',
    items: [{ name: 'Local LLMs' }, { name: 'RAG' }, { name: 'AI Agents' }, { name: 'MCP' }],
  },
  {
    title: 'Cloud & Storage',
    icon: 'Cloud',
    items: [{ name: 'AWS S3', logo: aws, light: true }, { name: 'Cloud Storage' }, { name: 'Temporary URLs' }],
  },
];

export const certifications = [
  'IBM Bob 2.0 Hackathon',
  'Civil Service Eligible Professional (2024)',
  'Project Management Essentials Certified (2022)',
  'Lean Six Sigma White Belt Certified (2022)',
  'Oracle Java Foundation Certified (2020)',
];

export const education = {
  degree: 'BS in Computer Science',
  school: 'Divine Word College of Legazpi',
  years: '2019 — 2023',
};
