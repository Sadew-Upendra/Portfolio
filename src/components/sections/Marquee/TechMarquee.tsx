import { marqueeItems } from "@/data/marquee";

export function TechMarquee() {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <div aria-hidden="true" className="relative overflow-hidden py-8">
      <div className="group relative -mx-4 -rotate-1 border-y border-white/[0.08] bg-surface/45 py-4 backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center whitespace-nowrap pr-10"
            >
              <span className="cursor-default font-mono text-xs font-medium uppercase tracking-[0.22em] text-muted/85 transition-colors duration-200 group-hover:text-muted/40 hover:!text-ink">
                {name}
              </span>
              <span className="ml-10 text-[10px] text-white/20">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


/* 
import { marqueeItems } from "@/data/marquee";

export function TechMarquee() {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <div aria-hidden className="relative overflow-hidden py-6">
      <div className="group -mx-4 -rotate-1 border-y border-lamp/20 bg-surface/50 py-3.5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <span
              key={i}
              className="flex items-center whitespace-nowrap pr-8 font-mono text-xs font-medium tracking-widest text-ink/80 transition-colors hover:text-lamp"
            >
              {name.toUpperCase()}
              <span className="ml-8 text-[10px] text-lamp">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
} 
*/
