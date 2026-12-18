import React from 'react';

interface TechLogoIconProps {
  name: string;
  className?: string;
}

export const TechLogoIcon: React.FC<TechLogoIconProps> = ({
  name,
  className = 'w-4 h-4 shrink-0',
}) => {
  const key = name.toLowerCase();

  // React.js & React Router
  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke={key.includes('router') ? '#F43F5E' : '#38BDF8'}
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#38BDF8"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  // TypeScript
  if (key.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
        <path
          d="M7.5 11.5h4.8M9.9 11.5V18M18.2 12.2c-.6-.6-1.4-.9-2.3-.9-1.4 0-2.3.7-2.3 1.8 0 1.2.9 1.6 2.3 2 1.2.3 1.8.6 1.8 1.4 0 .9-.8 1.4-2 1.4-1 0-1.9-.4-2.5-1"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // JavaScript
  if (key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#FACC15" />
        <path
          d="M11.5 11v4.8c0 1.4-.8 2.2-2.1 2.2-.8 0-1.4-.3-1.8-.8M18.1 12.1c-.5-.5-1.2-.8-2-.8-1.2 0-2 .6-2 1.6 0 1 .7 1.4 2 1.7 1.1.3 1.6.6 1.6 1.4 0 .8-.7 1.3-1.8 1.3-.9 0-1.7-.3-2.2-.9"
          stroke="#0A0A0B"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Java
  if (key === 'java') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.5 12h9.5v3.2a4.8 4.8 0 0 1-9.5 0V12Z"
          stroke="#F97316"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M16 12.7h1.8a2.1 2.1 0 0 1 0 4.2H16"
          stroke="#F97316"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M9.5 8.8c0-1.2 1.6-1.7 1.6-3M13 8.8c0-1.2 1.6-1.7 1.6-3M6.2 20h10.6"
          stroke="#FB923C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Tailwind CSS
  if (key.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 6.5c-2.6 0-4.2 1.3-4.8 3.8 1-1.3 2.1-1.8 3.4-1.4.8.2 1.3.8 1.9 1.4 1 1 2.1 2.2 4.7 2.2 2.6 0 4.2-1.3 4.8-3.8-1 1.3-2.1 1.8-3.4 1.4-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.2-4.7-2.2ZM6.8 12.8c-2.6 0-4.2 1.3-4.8 3.8 1-1.3 2.1-1.8 3.4-1.4.8.2 1.3.8 1.9 1.4 1 1 2.1 2.2 4.7 2.2 2.6 0 4.2-1.3 4.8-3.8-1 1.3-2.1 1.8-3.4 1.4-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.2-4.7-2.2Z"
          fill="#22D3EE"
        />
      </svg>
    );
  }

  // HTML5
  if (key.includes('html')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M4 3.5h16l-1.5 15L12 20.5 5.5 18.5 4 3.5Z" fill="#E34F26" />
        <path
          d="M16 7.5H8.5l.3 3.2h6.9l-.5 5-3.2 1-3.2-1-.2-2"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // CSS3
  if (key.includes('css')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M4 3.5h16l-1.5 15L12 20.5 5.5 18.5 4 3.5Z" fill="#264DE4" />
        <path
          d="M8.5 7.5h7l-.4 3.2H9.6m5.5 0-.4 4.8-2.7.9-2.7-.9-.2-1.8"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Node.js
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.8 19.8 7.3v9L12 20.8 4.2 16.3v-9L12 2.8Z"
          stroke="#4ADE80"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="7.2"
          fontWeight="800"
          fill="#4ADE80"
          fontFamily="monospace"
        >
          JS
        </text>
      </svg>
    );
  }

  // Express.js
  if (key.includes('express')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect
          x="2.5"
          y="4.5"
          width="19"
          height="15"
          rx="3"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.6"
        />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill="currentColor"
          fontFamily="monospace"
        >
          ex
        </text>
      </svg>
    );
  }

  // REST API
  if (key.includes('rest')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M5 8.5h13m0 0-3-3m3 3-3 3M19 15.5H6m0 0 3-3m-3 3 3 3"
          stroke="#34D399"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // JWT Authentication / RBAC / Session Management
  if (key.includes('jwt') || key.includes('rbac') || key.includes('session')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 3 5 6v5.8c0 4.6 3 8.4 7 9.6 4-1.2 7-5 7-9.6V6l-7-3Z"
          stroke={key.includes('jwt') ? '#F472B6' : key.includes('rbac') ? '#34D399' : '#A78BFA'}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="11.5"
          r="2"
          fill={key.includes('jwt') ? '#F472B6' : key.includes('rbac') ? '#34D399' : '#A78BFA'}
        />
      </svg>
    );
  }

  // Supabase
  if (key.includes('supabase')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M13.6 3.2 5.4 13.4c-.5.6-.1 1.6.7 1.6H12v5.8l8.6-10.2c.5-.6.1-1.6-.7-1.6H13.6V3.2Z"
          fill="#3ECF8E"
        />
      </svg>
    );
  }

  // PostgreSQL / MySQL / SQL / DBMS / MySQL Workbench
  if (
    key.includes('postgres') ||
    key.includes('mysql') ||
    key === 'sql' ||
    key.includes('dbms')
  ) {
    const color = key.includes('postgres')
      ? '#60A5FA'
      : key.includes('mysql')
        ? '#F59E0B'
        : '#38BDF8';
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <ellipse cx="12" cy="6.2" rx="7" ry="2.8" stroke={color} strokeWidth="1.7" />
        <path
          d="M5 6.2v11.6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.2"
          stroke={color}
          strokeWidth="1.7"
        />
        <path
          d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8"
          stroke={color}
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  // Gemini API
  if (key.includes('gemini')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="gemini-spark" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" />
            <stop offset="0.5" stopColor="#A78BFA" />
            <stop offset="1" stopColor="#C6F432" />
          </linearGradient>
        </defs>
        <path
          d="M12 2.5C12.7 8.1 15.9 11.3 21.5 12c-5.6.7-8.8 3.9-9.5 9.5-.7-5.6-3.9-8.8-9.5-9.5 5.6-.7 8.8-3.9 9.5-9.5Z"
          fill="url(#gemini-spark)"
        />
      </svg>
    );
  }

  // OpenAI API & AI Evaluation Workflows
  if (key.includes('openai') || key.includes('ai evaluation')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="#A78BFA" strokeWidth="1.6" />
        <path
          d="M12 4.5 18.5 8.2v7.6L12 19.5l-6.5-3.7V8.2L12 4.5Z"
          stroke="#38BDF8"
          strokeWidth="1.4"
        />
        <circle cx="12" cy="12" r="2.2" fill="#E879F9" />
      </svg>
    );
  }

  // Data Structures & Algorithms / Problem Solving
  if (key.includes('data structures') || key.includes('problem solving')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="5.5" r="2.3" stroke="#C6F432" strokeWidth="1.7" />
        <circle cx="6.2" cy="17" r="2.3" stroke="#38BDF8" strokeWidth="1.7" />
        <circle cx="17.8" cy="17" r="2.3" stroke="#38BDF8" strokeWidth="1.7" />
        <path
          d="M10.8 7.5 7.3 14.9M13.2 7.5l3.5 7.4M8.5 17h7"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  // Object-Oriented Programming (OOP)
  if (key.includes('object-oriented') || key.includes('oop')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z"
          stroke="#38BDF8"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M12 12v9M12 12l8-4.5M12 12 4 7.5" stroke="#38BDF8" strokeWidth="1.5" />
      </svg>
    );
  }

  // Operating Systems (OS)
  if (key.includes('operating systems')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="6.5" y="6.5" width="11" height="11" rx="2" stroke="#818CF8" strokeWidth="1.7" />
        <rect x="10" y="10" width="4" height="4" rx="0.8" fill="#818CF8" />
        <path
          d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"
          stroke="#818CF8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Git & GitHub
  if (key.includes('git')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="7" cy="6" r="2.2" stroke="#FB923C" strokeWidth="1.7" />
        <circle cx="7" cy="18" r="2.2" stroke="#FB923C" strokeWidth="1.7" />
        <circle cx="17" cy="9" r="2.2" stroke="#FB923C" strokeWidth="1.7" />
        <path
          d="M7 8.2v7.6M17 11.2c0 3-2.5 4.3-7.8 4.6"
          stroke="#FB923C"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Postman
  if (key.includes('postman')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="#FF6C37" />
        <path
          d="m8.8 14.6 6.2-5.4-1.8 4.9 2 1.2-6.4-.7Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // VS Code
  if (key.includes('vs code')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4.2 8.8 17 19.8l3.2-1.6V5.8L17 4.2 4.2 15.2l2.3 1.4L17 8.6v6.8L6.5 7.4 4.2 8.8Z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  // Cloudflare Pages
  if (key.includes('cloudflare')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M17.5 17.5H7.2a3.7 3.7 0 0 1-.5-7.35 5.2 5.2 0 0 1 10.1-1.15A3.9 3.9 0 0 1 20.5 13a3.7 3.7 0 0 1-3 4.5Z"
          fill="#F97316"
        />
      </svg>
    );
  }

  // Vite
  if (key.includes('vite')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M4 5.5 12 20l8-14.5-8 2.2-8-2.2Z" stroke="#A78BFA" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m13.5 3.5-3.2 7.2h2.8l-1.5 5.3 4.8-7.5h-2.9l1.8-5Z" fill="#FACC15" />
      </svg>
    );
  }

  // Component Architecture / Reusable Components
  if (key.includes('component')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="#38BDF8" strokeWidth="1.7" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="#38BDF8" strokeWidth="1.7" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="#38BDF8" strokeWidth="1.7" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke="#C6F432" strokeWidth="1.7" />
      </svg>
    );
  }

  // Responsive Design / DOM Manipulation
  if (key.includes('responsive') || key.includes('dom')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="4.5" width="13" height="10" rx="2" stroke="#60A5FA" strokeWidth="1.7" />
        <rect x="15" y="9.5" width="6" height="10" rx="1.5" fill="#0A0A0B" stroke="#C6F432" strokeWidth="1.7" />
      </svg>
    );
  }

  // State Management / Event Handling / Game Logic / Conversational UI
  if (
    key.includes('state') ||
    key.includes('event') ||
    key.includes('game') ||
    key.includes('conversational')
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="#A78BFA" strokeWidth="1.7" />
        <path
          d="m10 8.5 5 3.5-5 3.5V8.5Z"
          fill="#C6F432"
        />
      </svg>
    );
  }

  // Fallback monogram
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex items-center justify-center rounded bg-black/10 dark:bg-white/10 font-mono-code text-[9px] font-bold`}
    >
      {initials}
    </span>
  );
};
