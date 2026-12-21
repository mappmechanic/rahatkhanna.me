"use client";

import { DOMAIN_LABEL, type DomainId, type SupervisionState } from "@/components/hero/hero-types";

export function HeroFallback({
  domain,
  supervision,
}: {
  domain: DomainId;
  supervision: SupervisionState;
}) {
  const hold = supervision === "hold";
  const accent = hold ? "#f0c36a" : domain === "healthcare" ? "#5ee0c0" : domain === "robotics" ? "#7ad7ff" : "#8ec8ff";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#05070d]" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(18,28,48,0.9), transparent 42%), radial-gradient(circle at 18% 20%, rgba(80,140,220,0.12), transparent 28%), #05070d",
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="fallback-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        {domain === "space" ? (
          <g fill="none" stroke={accent} strokeOpacity="0.55">
            <ellipse cx="720" cy="430" rx="280" ry="92" />
            <ellipse cx="720" cy="430" rx="210" ry="68" transform="rotate(-18 720 430)" />
            <ellipse cx="720" cy="430" rx="150" ry="48" transform="rotate(22 720 430)" />
            <circle cx="720" cy="430" r="46" fill={accent} fillOpacity="0.18" />
            <rect x="676" y="418" width="88" height="24" rx="4" fill={accent} fillOpacity="0.35" stroke="none" />
            <rect x="612" y="422" width="58" height="16" rx="2" fill={accent} fillOpacity="0.22" stroke="none" />
            <rect x="770" y="422" width="58" height="16" rx="2" fill={accent} fillOpacity="0.22" stroke="none" />
          </g>
        ) : null}
        {domain === "robotics" ? (
          <g fill="none" stroke={accent} strokeOpacity="0.6">
            <rect x="640" y="430" width="160" height="110" rx="28" fill={accent} fillOpacity="0.12" />
            {[0, 1, 2, 3, 4].map((finger) => {
              const x = 662 + finger * 28;
              const curl = hold ? 8 : 22;
              return (
                <g key={finger}>
                  <circle cx={x} cy="430" r="7" fill={accent} fillOpacity="0.7" stroke="none" />
                  <path d={`M${x} 430 L${x - curl} 360 L${x - curl * 1.4} 300`} />
                </g>
              );
            })}
          </g>
        ) : null}
        {domain === "healthcare" ? (
          <g>
            <circle cx="720" cy="430" r="180" fill="url(#fallback-core)" />
            {[
              [640, 390],
              [720, 350],
              [800, 390],
              [680, 470],
              [760, 470],
              [720, 430],
            ].map(([x, y], index) => (
              <circle key={index} cx={x} cy={y} r={index === 5 ? 16 : 9} fill={accent} fillOpacity="0.7" />
            ))}
            <path
              d="M640 390 L720 350 L800 390 L760 470 L680 470 Z M720 430 L640 390 M720 430 L800 390 M720 430 L720 350"
              fill="none"
              stroke={accent}
              strokeOpacity="0.45"
            />
          </g>
        ) : null}
        <text x="720" y="860" textAnchor="middle" fill="rgba(226,232,240,0.45)" fontSize="14">
          {DOMAIN_LABEL[domain]} · {hold ? "Hold" : "Approve"}
        </text>
      </svg>
    </div>
  );
}
