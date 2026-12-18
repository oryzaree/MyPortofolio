import React from 'react';
import {
  Layers,
  Database,
  Webhook,
  Brain,
  Lightbulb,
  MessageSquare,
  Users,
  Code2,
} from 'lucide-react';

/**
 * Renders the authentic brand SVG logo for technical skills and tools,
 * or a styled Lucide icon for conceptual/soft skill items.
 */
const SkillIcon = ({ icon, className = 'w-5 h-5 shrink-0' }) => {
  switch (icon) {
    case 'html':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
          <path fill="#EF652A" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
          <path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z" />
          <path fill="#FFFFFF" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z" />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z" />
          <path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z" />
          <path fill="#FFFFFF" d="M64 51.429h18.302l1.264-14.163H64V23.435h34.682l-.332 3.711-3.4 38.114H64V51.429z" />
          <path fill="#EBEBEB" d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018V87.349z" />
          <path fill="#FFFFFF" d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z" />
          <path fill="#EBEBEB" d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <rect width="128" height="128" rx="14" fill="#F7DF1E" />
          <path
            fill="#000000"
            d="M34.3 105.7l9.5-5.7c1.8 3.2 3.5 5.9 7.5 5.9 3.8 0 6.2-1.5 6.2-7.3V59h11.6v39.8c0 12.1-7.1 17.6-17.4 17.6-9.3 0-14.7-4.8-17.4-10.7zm41.1-1.2l9.5-5.5c2.5 4.1 5.8 7.1 11.5 7.1 4.8 0 7.9-2.4 7.9-5.8 0-4-3.2-5.4-8.5-7.7l-2.9-1.3c-8.5-3.6-14.1-8.1-14.1-17.7 0-8.8 6.7-15.5 17.2-15.5 7.5 0 12.9 2.6 16.7 9.4l-9.2 5.9c-2-3.6-4.2-5-7.5-5-3.4 0-5.6 2.2-5.6 5 0 3.5 2.2 4.9 7.2 7.1l2.9 1.3c10 4.3 15.6 8.6 15.6 18.4 0 10.6-8.3 16.4-19.5 16.4-10.9 0-17.9-5.2-21.2-12.1z"
          />
        </svg>
      );

    case 'cplusplus':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#00599C" d="M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4 1 3.5l106.8-62c-.6-1.2-1.5-2.1-2.4-2.7z" />
          <path fill="#004482" d="M10.7 95.3c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.9-.1-1.9-.6-2.8L10.7 95.3z" />
          <path fill="#659AD2" d="M117.3 33.3L64 64l53.3 30.7c.5-.9.7-2 .7-2.9V36.1c0-.9-.2-1.9-.7-2.8z" />
          <path fill="#FFFFFF" d="M64 89.2c-13.9 0-25.2-11.3-25.2-25.2S50.1 38.8 64 38.8c8.9 0 17.1 4.7 21.6 12.3l-10.9 6.3c-2.2-3.8-6.3-6.1-10.7-6.1-6.9 0-12.6 5.6-12.6 12.6s5.6 12.6 12.6 12.6c4.5 0 8.5-2.3 10.7-6.1l10.9 6.3c-4.5 7.7-12.7 12.5-21.6 12.5zm26.3-27.6h4.9v-4.9h4.4v4.9h4.9V66h-4.9v4.9h-4.4V66h-4.9v-4.4zm16.6 0h4.9v-4.9h4.4v4.9h4.9V66h-4.9v4.9h-4.4V66h-4.9v-4.4z" />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="pyBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#387EB8" />
              <stop offset="100%" stopColor="#366994" />
            </linearGradient>
            <linearGradient id="pyYellow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE052" />
              <stop offset="100%" stopColor="#FFC331" />
            </linearGradient>
          </defs>
          <path
            fill="url(#pyBlue)"
            d="M63.4 4.2c-30.2 0-28.3 13.1-28.3 13.1l.1 13.6h28.8V35H23.7S4.4 32.8 4.4 63.3s16.9 29.4 16.9 29.4h10.1V78.6s-.5-16.9 16.6-16.9h28.6s16.1.3 16.1-15.6V20c0-.1 2.4-15.8-29.3-15.8zM47.6 13.3a5.2 5.2 0 110 10.4 5.2 5.2 0 010-10.4z"
          />
          <path
            fill="url(#pyYellow)"
            d="M64.6 123.8c30.2 0 28.3-13.1 28.3-13.1l-.1-13.6H64V93h40.3s19.3 2.2 19.3-28.3-16.9-29.4-16.9-29.4H96.6v14.1s.5 16.9-16.6 16.9H51.4S35.3 66 35.3 81.9v26.1c0 .1-2.4 15.8 29.3 15.8zm15.8-9.1a5.2 5.2 0 110-10.4 5.2 5.2 0 010 10.4z"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path
            fill="#5382A1"
            d="M47.6 98.7s-4.5 2.6 3.2 3.5c9.3 1.1 14 .9 24.3-1 0 0 2.7 1.7 6.4 3.1-22.9 9.8-51.8-.6-33.9-5.6zm-2.8-13s-5 3.7 2.6 4.5c9.9 1 17.8 1.1 31.4-1.5 0 0 1.9 1.9 4.8 2.9-27.7 8.1-58.6.6-38.8-5.9zm45.7 16.6s3.2 2.6-3.5 4.7c-12.8 3.9-53.3 5-64.5.2-4-1.8 3.5-4.2 5.9-4.7 2.5-.5 3.9-.4 3.9-.4-4.5-3.2-29 6.2-12.5 8.9 45.2 7.3 82.4-3.3 70.7-8.7zM42.7 71.7s-21.3 5.1-7.5 6.9c5.8.8 17.4.6 28.2-.3 8.8-.7 17.7-2.3 17.7-2.3s-3.1 1.3-5.4 2.9c-21.6 5.7-63.4 3-51.4-2.8 10.2-4.9 18.4-4.4 18.4-4.4zm40.2 21.8c22.4-11.6 12-22.8 4.8-21.3-1.8.4-2.6.7-2.6.7s.7-1.1 1.9-1.5c14.4-5.1 25.5 14.9-4.6 22.9.1.1.4-.3.5-.8zM53.3 121.6c21.4 1.4 54.4-.8 55.1-10.9 0 0-1.5 3.8-17.7 6.9-18.3 3.4-40.8 3-54.2.8 0 0 2.7 2.3 16.8 3.2z"
          />
          <path
            fill="#E76F00"
            d="M72.1 55.8c7.4-8.5-1.9-16.1-1.9-16.1s18.7 9.6 10 21.7c-6.4 8.9-13.2 13.4-13.2 13.4s13.4-3.3 18.8-12.5c5.7-9.7-4.5-19-4.5-19s-4.8-3.8-11-9.3c-6.3-5.5-5.6-12.5-1.5-18.6 0 0-14 6.8-10.7 19.7 2.8 11 11.4 14.4 14 20.7zm-9.4 6.7c-13.2-10-4.9-22.5-4.9-22.5s-15.4 6.1-8.8 18.2c5.4 9.9 13.7 4.3 13.7 4.3z"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="bsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9013FE" />
              <stop offset="100%" stopColor="#6610F2" />
            </linearGradient>
          </defs>
          <rect x="6" y="12" width="116" height="104" rx="22" fill="url(#bsGrad)" />
          <path
            fill="#FFFFFF"
            d="M44 36h25.4c11.8 0 19.6 5.6 19.6 14.9 0 6.5-4.4 11.7-11 13v.4c8.7 1.1 14 6.5 14 14.7 0 10.6-8.4 17-22.2 17H44V36zm11.2 25.3h12.1c6.6 0 10.5-3.1 10.5-8.4 0-5.1-3.6-8-10.1-8H55.2v16.4zm0 25.8h13.4c7.2 0 11.4-3.2 11.4-8.9 0-5.6-4.3-8.7-11.9-8.7H55.2v17.6z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <circle cx="64" cy="64" r="11.4" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="5.5">
            <ellipse cx="64" cy="64" rx="54" ry="20.6" />
            <ellipse cx="64" cy="64" rx="54" ry="20.6" transform="rotate(60 64 64)" />
            <ellipse cx="64" cy="64" rx="54" ry="20.6" transform="rotate(120 64 64)" />
          </g>
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path
            fill="#0065A9"
            d="M95.6 119.5c2 1 4.4 1 6.4 0l21.3-10.3c2.9-1.4 4.7-4.3 4.7-7.5V26.3c0-3.2-1.8-6.1-4.7-7.5L102 8.5c-2.6-1.3-5.7-.8-7.8 1.2L37.5 61.5 14.3 43.9c-2-1.5-4.7-1.4-6.5.3L1.7 50c-2.2 2-2.2 5.5 0 7.5L22 76 1.7 94.5c-2.2 2-2.2 5.5 0 7.5l6.1 5.8c1.8 1.7 4.5 1.8 6.5.3l23.2-17.6 56.7 51.8c.4.4.9.8 1.4 1.2z"
            transform="scale(0.92) translate(5, 3)"
          />
          <path
            fill="#007ACC"
            d="M95.6 119.5c2 1 4.4 1 6.4 0l21.3-10.3c2.9-1.4 4.7-4.3 4.7-7.5V26.3c0-3.2-1.8-6.1-4.7-7.5L102 8.5c-2.6-1.3-5.7-.8-7.8 1.2L37.5 61.5 14.3 43.9c-2-1.5-4.7-1.4-6.5.3L1.7 50c-2.2 2-2.2 5.5 0 7.5L22 76l73.6 43.5z"
            transform="scale(0.92) translate(5, 3)"
          />
          <path
            fill="#1F9CF0"
            d="M95.6 8.5c2-1 4.4-1 6.4 0l21.3 10.3c2.9 1.4 4.7 4.3 4.7 7.5v75.4c0 3.2-1.8 6.1-4.7 7.5L102 119.5c-2.6 1.3-5.7.8-7.8-1.2V9.7c.4-.4.9-.9 1.4-1.2z"
            transform="scale(0.92) translate(5, 3)"
          />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#0ACF83" d="M44 120c11 0 20-9 20-20V80H44c-11 0-20 9-20 20s9 20 20 20z" />
          <path fill="#A259FF" d="M24 60c0-11 9-20 20-20h20v40H44c-11 0-20-9-20-20z" />
          <path fill="#F24E1E" d="M24 20C24 9 33 0 44 0h20v40H44C33 40 24 31 24 20z" />
          <path fill="#FF7262" d="M64 0h20c11 0 20 9 20 20s-9 20-20 20H64V0z" />
          <path fill="#1ABCFE" d="M104 60c0 11-9 20-20 20s-20-9-20-20 9-20 20-20 20 9 20 20z" />
        </svg>
      );

    case 'drawio':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <rect width="128" height="128" rx="20" fill="#F08705" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeLinecap="round"
            d="M64 46v18M64 64L38 86M64 64l26 22"
          />
          <rect x="44" y="20" width="40" height="28" rx="6" fill="#FFFFFF" />
          <rect x="18" y="80" width="40" height="28" rx="6" fill="#FFFFFF" />
          <rect x="70" y="80" width="40" height="28" rx="6" fill="#FFFFFF" />
        </svg>
      );

    case 'gns3':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <circle cx="64" cy="64" r="58" fill="#0099CC" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            d="M64 26v76M26 64h76M37 37l54 54M91 37L37 91"
            opacity="0.7"
          />
          <circle cx="64" cy="64" r="20" fill="#FFFFFF" />
          <circle cx="64" cy="64" r="10" fill="#0099CC" />
          <circle cx="64" cy="24" r="9" fill="#FFFFFF" />
          <circle cx="64" cy="104" r="9" fill="#FFFFFF" />
          <circle cx="24" cy="64" r="9" fill="#FFFFFF" />
          <circle cx="104" cy="64" r="9" fill="#FFFFFF" />
        </svg>
      );

    case 'fullstack':
      return <Layers className={`${className} text-indigo-500`} aria-hidden="true" />;
    case 'database':
      return <Database className={`${className} text-emerald-500`} aria-hidden="true" />;
    case 'api':
      return <Webhook className={`${className} text-amber-500`} aria-hidden="true" />;
    case 'thinking':
      return <Brain className={`${className} text-purple-500`} aria-hidden="true" />;
    case 'problem':
      return <Lightbulb className={`${className} text-yellow-500`} aria-hidden="true" />;
    case 'communication':
      return <MessageSquare className={`${className} text-sky-500`} aria-hidden="true" />;
    case 'teamwork':
      return <Users className={`${className} text-rose-500`} aria-hidden="true" />;
    default:
      return <Code2 className={`${className} text-primary-500`} aria-hidden="true" />;
  }
};

export default SkillIcon;
