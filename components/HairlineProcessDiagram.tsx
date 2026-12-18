'use client';

import React, { useState, useRef } from 'react';
import { ADMISSIONS_PROCESS_STEPS } from '@/lib/partner-program';

/**
 * Pointer-reactive isometric SVG hairline pathway diagram
 * Inspired by lucasmarkes/hairline: zero dependencies, pure inline SVG + CSS transforms.
 */
export default function HairlineProcessDiagram({
  activeStep,
  onSelectStep,
}: {
  activeStep: number;
  onSelectStep: (idx: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const resetPointer = () => setPointer({ x: 0, y: 0 });

  // Isometric coordinates for 6 ascending pathway platforms
  const nodes = [
    { x: 64, y: 186 },
    { x: 146, y: 158 },
    { x: 228, y: 132 },
    { x: 310, y: 108 },
    { x: 392, y: 84 },
    { x: 474, y: 58 },
  ];

  const pathD = nodes
    .map((n, i) => (i === 0 ? `M ${n.x} ${n.y}` : `L ${n.x} ${n.y}`))
    .join(' ');

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative w-full rounded-lg bg-[#064E3B] border border-[#10B981]/30 overflow-hidden select-none"
      aria-label="Interactive 6-step study abroad admissions pathway"
    >
      {/* Subtle architectural corner markers */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t border-l border-[#10B981]/70" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b border-r border-[#FBBF24]/80" />

      <svg
        viewBox="0 0 540 250"
        className="w-full h-auto block"
        role="img"
        aria-label="Isometric admissions journey from profile assessment to departure"
      >
        <defs>
          <linearGradient id="hlLineGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#10B981" stopOpacity="1" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Subtle isometric ground grid */}
        <g opacity="0.16" stroke="#10B981" strokeWidth="0.75">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`g1-${i}`} x1={30 + i * 75} y1={240} x2={150 + i * 75} y2={15} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`g2-${i}`} x1={10} y1={55 + i * 44} x2={530} y2={55 + i * 44} strokeDasharray="3 5" />
          ))}
        </g>

        {/* Base hairline pathway */}
        <path
          d={pathD}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Animated active hairline stream */}
        <path
          d={pathD}
          fill="none"
          stroke="url(#hlLineGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          className="hairline-flow"
        />

        {/* Completed segment solid highlight */}
        {activeStep > 0 && (
          <path
            d={nodes
              .slice(0, activeStep + 1)
              .map((n, i) => (i === 0 ? `M ${n.x} ${n.y}` : `L ${n.x} ${n.y}`))
              .join(' ')}
            fill="none"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ transition: 'all 0.35s ease' }}
          />
        )}

        {/* Isometric stacked hairline plates */}
        {ADMISSIONS_PROCESS_STEPS.map((item, idx) => {
          const n = nodes[idx];
          const isActive = idx === activeStep;
          const isDone = idx < activeStep;
          const lift = isActive ? -14 : isDone ? -6 : 0;
          const parallaxX = pointer.x * (idx - 2.5) * 2.4;
          const parallaxY = pointer.y * (idx + 1) * 1.6;
          const tx = n.x + parallaxX;
          const ty = n.y + lift + parallaxY;

          return (
            <g
              key={item.step}
              onClick={() => onSelectStep(idx)}
              onMouseEnter={() => onSelectStep(idx)}
              role="button"
              tabIndex={0}
              aria-label={`Step ${item.step}: ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStep(idx);
                }
              }}
              className="cursor-pointer focus:outline-none"
              style={{ transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              transform={`translate(${tx}, ${ty})`}
            >
              {/* Isometric drop guide line to floor */}
              <line
                x1={0}
                y1={14}
                x2={0}
                y2={Math.max(18, 226 - (n.y + lift + parallaxY))}
                stroke={isActive ? '#FBBF24' : '#10B981'}
                strokeOpacity={isActive ? 0.65 : 0.22}
                strokeWidth="1"
                strokeDasharray="2 3"
              />

              {/* Shadow diamond on floor */}
              <polygon
                points="0,20 26,32 0,44 -26,32"
                fill="rgba(0,0,0,0.22)"
                opacity={isActive ? 0.8 : 0.4}
              />

              {/* Side thickness walls */}
              <polygon
                points="-28,0 0,14 0,22 -28,8"
                fill={isActive ? '#D97706' : isDone ? '#047857' : '#111827'}
                stroke={isActive ? '#FBBF24' : '#10B981'}
                strokeWidth="0.9"
              />
              <polygon
                points="28,0 0,14 0,22 28,8"
                fill={isActive ? '#B45309' : isDone ? '#065F46' : '#0B2847'}
                stroke={isActive ? '#FBBF24' : '#10B981'}
                strokeWidth="0.9"
              />

              {/* Top diamond isometric plate */}
              <polygon
                points="0,-14 28,0 0,14 -28,0"
                fill={isActive ? '#FBBF24' : isDone ? '#10B981' : '#065F46'}
                stroke={isActive ? '#FFFFFF' : isDone ? '#FBBF24' : '#10B981'}
                strokeWidth={isActive ? '1.6' : '1'}
              />

              {/* Pulse halo for active step */}
              {isActive && (
                <circle
                  cx={0}
                  cy={0}
                  r={22}
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="1"
                  className="hairline-node"
                />
              )}

              {/* Step number */}
              <text
                x={0}
                y={4}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="900"
                fill={isActive || isDone ? '#111827' : '#FFFFFF'}
              >
                {item.step}
              </text>

              {/* Step short label */}
              <text
                x={0}
                y={-22}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                letterSpacing="0.06em"
                fill={isActive ? '#FBBF24' : 'rgba(255,255,255,0.78)'}
              >
                {item.short.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Bottom caption strip */}
      <div className="px-4 py-2.5 bg-[#022C22]/90 border-t border-[#10B981]/20 flex items-center justify-between gap-3 text-[11px]">
        <span className="font-bold text-[#10B981] uppercase tracking-wider">
          Interactive Journey · Hover or tap any plate
        </span>
        <span className="font-black text-[#FBBF24] tabular-nums">
          {ADMISSIONS_PROCESS_STEPS[activeStep].step} / 06 · {ADMISSIONS_PROCESS_STEPS[activeStep].duration}
        </span>
      </div>
    </div>
  );
}
