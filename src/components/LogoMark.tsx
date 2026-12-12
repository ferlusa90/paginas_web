import { motion } from 'motion/react';

interface LogoMarkProps {
  className?: string;
  animated?: boolean;
}

export function LogoMark({ className = 'w-14 h-8', animated = false }: LogoMarkProps) {
  const Wrapper = animated ? motion.svg : 'svg';
  const motionProps = animated
    ? {
        whileHover: { scale: 1.04 },
        transition: { type: 'spring' as const, stiffness: 320, damping: 24 },
      }
    : {};

  return (
    <Wrapper
      viewBox="0 0 120 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...motionProps}
    >
      <g fill="#E589A8">
        <path d="M51 16C46.5 9.2 38.8 5 30 5C16.2 5 5 15.8 4 29.3H12.2C13.2 20.1 20.8 13.1 30 13.1C38.1 13.1 45 18.4 47.4 25.8H60V16H51Z" />
        <path d="M4 33.8C5.4 46.7 16.5 57 30 57C40.1 57 48.8 51.4 53.1 43.2H60V35.2H47.3C44.8 43.3 38.2 48.9 30 48.9C21 48.9 13.5 42.3 12.2 33.8H33L28.7 27.6H4V33.8Z" />
        <path d="M69 16C73.5 9.2 81.2 5 90 5C103.8 5 115 15.8 116 29.3H107.8C106.8 20.1 99.2 13.1 90 13.1C81.9 13.1 75 18.4 72.6 25.8H60V16H69Z" />
        <path d="M116 33.8C114.6 46.7 103.5 57 90 57C79.9 57 71.2 51.4 66.9 43.2H60V35.2H72.7C75.2 43.3 81.8 48.9 90 48.9C99 48.9 106.5 42.3 107.8 33.8H87L91.3 27.6H116V33.8Z" />
      </g>
    </Wrapper>
  );
}
