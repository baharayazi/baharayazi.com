import React from 'react';
import { profile } from '@/content/profile';

export const ActivitiesOutput: React.FC = () => {
  return (
    <div className="space-y-5">
      {profile.activities.map((group) => (
        <section key={group.label} className="space-y-2">
          <div className="font-semibold text-term-accent">{group.label}</div>
          <ul className="space-y-2">
            {group.items.map((item) => (
              <li key={`${item.role}-${item.period}`} className="grid grid-cols-[2ch_minmax(0,1fr)]">
                <span className="select-none text-term-pink" aria-hidden="true">
                  ▸
                </span>
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-semibold text-term-text">{item.role}</span>
                    <span className="text-xs text-term-dim sm:text-[13px]">{item.period}</span>
                  </div>
                  <div className="text-term-dim">{item.org}</div>
                  {item.details?.map((line) => (
                    <div key={line} className="text-term-text">
                      {line}
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
