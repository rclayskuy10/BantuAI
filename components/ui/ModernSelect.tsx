'use client';

import { Fragment, useCallback, useEffect, useRef } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModernSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  ariaLabelledBy?: string;
  className?: string;
}

export default function ModernSelect({
  value,
  onChange,
  options,
  ariaLabelledBy,
  className
}: ModernSelectProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const closeOnScroll = useCallback(() => {
    buttonRef.current?.click();
  }, []);

  return (
    <Listbox value={value} onChange={onChange}>
      {({ open }) => (
        <div className={cn('relative', className)}>
          <ScrollClose open={open} onClose={closeOnScroll} />
        <Listbox.Button
          aria-labelledby={ariaLabelledBy}
          ref={buttonRef}
          className={cn(
            'flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200/80',
            'bg-white/90 px-4 pb-3 pt-6 text-left text-sm text-slate-900 shadow-sm',
            'transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-slate-200/70',
            'hover:border-slate-300 hover:bg-white'
          )}
        >
          <span className="truncate font-medium text-slate-800">{value}</span>
          <ChevronDown className="h-4 w-4 text-slate-400" />
        </Listbox.Button>

        <Transition
          as={Fragment}
          show={open}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 translate-y-1 scale-95"
          enterTo="opacity-100 translate-y-0 scale-100"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0 scale-100"
          leaveTo="opacity-0 translate-y-1 scale-95"
        >
          <Listbox.Options
            className={cn(
              'absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200/70',
              'bg-white/95 p-1 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.55)] backdrop-blur',
              'max-h-64 overflow-auto scrollbar-modern'
            )}
          >
            {options.map((option) => (
              <Listbox.Option key={option} value={option}>
                {({ active, selected }) => (
                  <div
                    className={cn(
                      'flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-sm',
                      'transition-colors duration-150',
                      active ? 'bg-slate-900 text-white' : 'text-slate-700'
                    )}
                  >
                    <span className={cn('whitespace-normal leading-relaxed', selected && 'font-semibold')}>
                      {option}
                    </span>
                    {selected && (
                      <Check className={cn('h-4 w-4', active ? 'text-white' : 'text-slate-900')} />
                    )}
                  </div>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
        </div>
      )}
    </Listbox>
  );
}

function ScrollClose({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const handleWheel = () => onClose();
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchmove', handleWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchmove', handleWheel);
    };
  }, [open, onClose]);

  return null;
}
