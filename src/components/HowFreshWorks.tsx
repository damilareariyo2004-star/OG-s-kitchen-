import React from 'react';
import { MotionReveal } from './BrandPrimitives';

const STEPS = [
  {
    index: '01',
    title: 'Pick Your Plate',
    body: 'Choose from 6 fresh pepper soups, hearty swallows, rice dishes, and signature combos.',
  },
  {
    index: '02',
    title: 'Cooked Fresh (40–45 min)',
    body: 'Every pot starts fresh when your order lands. Zero reheated plates, ever.',
  },
  {
    index: '03',
    title: 'Delivery Anytime or Lounge',
    body: 'Dispatched hot straight to your hostel or gate — or hang out inside while it simmers.',
  },
];

export const HowFreshWorks: React.FC = () => {
  return (
    <section className="border-b border-[#E5DFD7] bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch divide-y divide-[#E5DFD7] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map((step, i) => (
            <MotionReveal
              key={step.index}
              delay={i * 0.08}
              className="flex flex-col justify-start py-12 md:px-8 md:py-16 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-mono-tabular block text-[42px] font-medium leading-none tracking-[-0.04em] text-[#E5DFD7] sm:text-[52px]">
                {step.index}
              </span>
              <h3 className="font-display mt-5 text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#141110]">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[300px] text-[14.5px] leading-[1.65] text-[#635B54]">
                {step.body}
              </p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
