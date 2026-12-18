import React from 'react';

export const AwsAcademyLogo: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="38"
      height="38"
      rx="10"
      className="fill-[#232F3E] dark:fill-[#1A222D]"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    <path
      d="M11.5 18.2C11.5 15.8 13.4 14 15.8 14C17.2 14 18.4 14.7 19.1 15.8C19.6 15.5 20.2 15.3 20.9 15.3C22.8 15.3 24.4 16.9 24.4 18.8C24.4 19 24.4 19.2 24.3 19.4C26 19.7 27.3 21.1 27.3 22.9C27.3 24.9 25.7 26.5 23.7 26.5H15C12.5 26.5 10.5 24.5 10.5 22C10.5 20.3 11.4 18.8 12.8 18.1"
      stroke="#FFFFFF"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.5 29.8C16.9 32.3 22.8 32.4 27.6 29.8"
      stroke="#FF9900"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M25.7 28.6L28.4 29.5L27.5 32.2"
      stroke="#FF9900"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const OracleLogo: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="38"
      height="38"
      rx="10"
      className="fill-[#F80000]/10 dark:fill-[#F80000]/15"
      stroke="#F80000"
      strokeOpacity="0.28"
    />
    <rect
      x="8.5"
      y="14"
      width="23"
      height="12"
      rx="6"
      stroke="#F80000"
      strokeWidth="3.2"
    />
  </svg>
);

export const DeepLearningAiLogo: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="38"
      height="38"
      rx="10"
      className="fill-[#EF4444]/10 dark:fill-[#FF5C5C]/15"
      stroke="#EF4444"
      strokeOpacity="0.28"
    />
    <circle cx="13" cy="20" r="3" fill="#EF4444" />
    <circle cx="21" cy="13.5" r="2.75" fill="#EF4444" />
    <circle cx="21" cy="26.5" r="2.75" fill="#EF4444" />
    <circle cx="28" cy="20" r="3" fill="#F97316" />
    <path
      d="M15.4 18.2L18.8 15.2M15.4 21.8L18.8 24.8M23.2 15.2L26 18M23.2 24.8L26 22"
      stroke="#EF4444"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

export const HackerRankLogo: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="38"
      height="38"
      rx="10"
      className="fill-[#0E1726] dark:fill-[#0F1B14]"
      stroke="#2EC866"
      strokeOpacity="0.35"
    />
    <path
      d="M14 13V27M23 13V27M14 20H23"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <rect x="25.5" y="13" width="3.5" height="14" rx="1" fill="#2EC866" />
  </svg>
);
