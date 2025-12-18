import { combineClassnames } from '@utils';
import React from 'react';

// --- Color Components ---

// Keep ColorSwatch for backward compatibility if needed, or we can just add ColorChip here.
export const ColorSwatch = ({
  color,
  size = 'md',
  onClick,
}: {
  color: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-16 h-16 rounded-xl after:content-[attr(data-color)] after:absolute after:-bottom-5 after:left-1/2 after:-translate-x-1/2 after:text-[10px] after:text-[#A39A95] after:whitespace-nowrap',
  };

  return (
    <div
      className={combineClassnames(
        'relative cursor-pointer rounded-full shadow-sm ring-2 ring-white transition-transform hover:scale-110',
        sizeClasses[size],
      )}
      style={{ backgroundColor: color }}
      onClick={onClick}
      data-color={size === 'lg' ? color : undefined}
      title={color}
    />
  );
};

export const ColorChip = ({
  color,
  label,
  onClick,
}: {
  color: string;
  label?: string;
  onClick?: () => void;
}) => {
  return (
    <div
      className='group flex cursor-pointer items-center gap-2 rounded-full border border-[#E5DBCE] bg-white py-1.5 pr-3 pl-1.5 shadow-sm transition-all hover:border-[#D4A88C] hover:shadow-md'
      onClick={onClick}
      title={color}
    >
      <div
        className='h-6 w-6 rounded-full shadow-inner ring-1 ring-black/5'
        style={{ backgroundColor: color }}
      />
      <span className='font-mono text-xs font-medium text-[#5A4E48] capitalize group-hover:text-[#7D6B60]'>
        {label || color}
      </span>
    </div>
  );
};

// --- Tag Components ---

const Tag = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={combineClassnames(
      'rounded-full border border-[#E5DBCE] px-3 py-1 text-xs capitalize',
      className,
    )}
  >
    {children}
  </span>
);

export const StyleTag = ({
  label,
  large = false,
}: {
  label: string;
  large?: boolean;
}) => (
  <Tag
    className={
      large
        ? 'bg-linear-to-br from-[#FDF8F3] to-[#F5F0E8] px-4 py-2 text-sm text-[#5A4E48]'
        : 'bg-white text-[#5A4E48]'
    }
  >
    {label}
  </Tag>
);

export const FabricTag = ({
  label,
  large = false,
}: {
  label: string;
  large?: boolean;
}) => (
  <Tag
    className={
      large
        ? 'border-none bg-[#D4A88C] px-4 py-1.5 font-medium text-white'
        : 'bg-white text-[#5A4E48]'
    }
  >
    {label}
  </Tag>
);

export const PatternTag = ({ label }: { label: string }) => (
  <Tag className='border-none bg-gradient-to-br from-[#7D6B60] to-[#5A4E48] px-4 py-2 font-medium text-white'>
    {label}
  </Tag>
);

export const MoodKeywordTag = ({ label }: { label: string }) => (
  <span className='rounded-full bg-gradient-to-br from-[#D4A88C] to-[#C49779] px-5 py-2.5 text-sm font-semibold tracking-wider text-white uppercase shadow-md'>
    {label}
  </span>
);

export const DemoTag = ({ label }: { label: string }) => (
  <span className='rounded-2xl bg-[#D4A88C] px-3.5 py-1.5 text-xs font-medium text-white'>
    {label}
  </span>
);

// --- Layout Components ---

export const SectionTitle = ({
  icon,
  title,
  className,
}: {
  icon: string;
  title: string;
  className?: string;
}) => (
  <div
    className={combineClassnames(
      'mb-4 flex items-center gap-3 border-b border-[#E5DBCE/60] pb-2 text-sm font-bold tracking-wide text-[#5A4E48] uppercase',
      className,
    )}
  >
    <span className='flex h-6 w-6 items-center justify-center rounded-full bg-[#E5DBCE]/30 text-base'>
      {icon}
    </span>
    {title}
  </div>
);

export const MoodboardSection = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={combineClassnames('mb-8', className)}>{children}</div>;
