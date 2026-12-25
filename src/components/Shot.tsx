import React from 'react';
import { crops } from '../data/crops';
import { findCase } from '../data/workIndex';

/** A close-up of a dashboard capture with the figures that matter marked in gold. Never lazy: lazy images stay blank on a fast scroll. */
export const Shot: React.FC<{ id: string; alt: string }> = ({ id, alt }) => {
  const { size, view, marks } = crops[id];
  const [x, y] = view;
  const w = view[2] - x;
  const h = view[3] - y;
  const pct = (n: number, of: number) => `${(n / of) * 100}%`;

  return (
    <span dir="ltr" className="relative block w-full overflow-hidden bg-white" style={{ aspectRatio: `${w} / ${h}` }}>
      <img
        src={findCase(id).image}
        alt={alt}
        width={size[0]}
        height={size[1]}
        fetchPriority="low"
        className="absolute h-auto max-w-none"
        style={{ width: pct(size[0], w), left: pct(-x, w), top: pct(-y, h) }}
      />
      {marks.map((m) => (
        <span
          key={m.join()}
          className="mark"
          style={{ left: pct(m[0] - x, w), top: pct(m[1] - y, h), width: pct(m[2] - m[0], w), height: pct(m[3] - m[1], h) }}
        />
      ))}
    </span>
  );
};
