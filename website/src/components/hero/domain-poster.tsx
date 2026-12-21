import type { DomainId } from "@/components/hero/hero-types";

export function DomainPoster({ domain }: { domain: DomainId }) {
  if (domain === "space") {
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="space-glow" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#7ad4ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#05070d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#070b14" />
        <circle cx="320" cy="200" r="170" fill="url(#space-glow)" />
        <ellipse cx="320" cy="205" rx="190" ry="62" fill="none" stroke="#7ad4ff" strokeOpacity="0.55" />
        <ellipse cx="320" cy="205" rx="140" ry="44" fill="none" stroke="#4cc3ff" strokeOpacity="0.7" transform="rotate(-16 320 205)" />
        <circle cx="214" cy="248" r="42" fill="#16375f" />
        <circle cx="214" cy="248" r="50" fill="none" stroke="#7ad4ff" strokeOpacity="0.35" />
        <rect x="286" y="188" width="68" height="28" rx="5" fill="#d7e7f4" />
        <rect x="236" y="194" width="46" height="16" rx="2" fill="#2f7ec4" />
        <rect x="358" y="194" width="46" height="16" rx="2" fill="#2f7ec4" />
        <circle cx="320" cy="176" r="10" fill="#9fd4ff" />
      </svg>
    );
  }

  if (domain === "robotics") {
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="400" fill="#08090e" />
        <rect x="236" y="214" width="168" height="86" rx="24" fill="#c5ced6" />
        {[0, 1, 2, 3, 4].map((finger) => {
          const x = 258 + finger * 30;
          return (
            <g key={finger} stroke="#d7e7f2" strokeWidth="8" fill="none" strokeLinecap="round">
              <path d={`M${x} 214 L${x - 8} 150 L${x - 14} 108`} />
              <circle cx={x} cy="214" r="7" fill="#f0b45a" stroke="none" />
              <circle cx={x - 8} cy="150" r="6" fill="#5ce1ff" stroke="none" />
            </g>
          );
        })}
        <rect x="292" y="300" width="56" height="28" rx="10" fill="#9aa7b2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#06100e" />
      <g stroke="#6ff0c8" strokeOpacity="0.45" fill="none">
        <path d="M210 170 L320 120 L430 176 L390 270 L250 268 Z" />
        <path d="M320 200 L210 170 M320 200 L430 176 M320 200 L320 120 M320 200 L250 268 M320 200 L390 270" />
      </g>
      {[
        [210, 170, 10],
        [320, 120, 12],
        [430, 176, 10],
        [250, 268, 9],
        [390, 270, 9],
        [320, 200, 16],
      ].map(([x, y, r], index) => (
        <circle key={index} cx={x} cy={y} r={r} fill="#6ff0c8" />
      ))}
    </svg>
  );
}
