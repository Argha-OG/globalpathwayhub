'use client';

import React, { useState } from 'react';
import { BANGLADESH_DIVISIONS, BANGLADESH_DISTRICTS } from '@/lib/bangladesh';
import {
  BD_DISTRICT_POINTS,
  BD_DIVISION_SHAPES,
  BD_HQ_POINT,
  BD_MAP_VIEWBOX,
} from '@/lib/bangladesh-map-data';

const DIVISION_MAP = Object.fromEntries(BANGLADESH_DIVISIONS.map((d) => [d.slug, d]));
const DISTRICT_NAME_MAP = Object.fromEntries(
  BANGLADESH_DISTRICTS.map((d) => [d.slug, { name: d.name, bnName: d.bnName }])
);

/**
 * Accurate interactive 8-division choropleth map of Bangladesh.
 * Built from official CC0 1.0 geoBoundaries BGD-ADM1 GeoJSON boundaries
 * with cos(lat) aspect-corrected projection and all 64 district coordinates.
 */
export default function HairlineBangladeshMap({
  selectedSlug,
  onSelectDivision,
}: {
  selectedSlug: string;
  onSelectDivision: (slug: string) => void;
}) {
  const [hoverSlug, setHoverSlug] = useState<string | null>(null);
  const [hoverDistrict, setHoverDistrict] = useState<string | null>(null);

  const activeSlug = hoverSlug || selectedSlug;
  const activeDivision = DIVISION_MAP[activeSlug] || BANGLADESH_DIVISIONS[0];
  const activeShape = BD_DIVISION_SHAPES.find((s) => s.slug === activeSlug);
  const hoveredDistrictInfo = hoverDistrict ? DISTRICT_NAME_MAP[hoverDistrict] : null;

  return (
    <div className="relative w-full rounded-xl bg-white border border-[#E7E5E4] shadow-[0_1px_3px_rgba(17,24,39,0.05)] overflow-hidden select-none">
      {/* Top Cartographic Header Strip */}
      <div className="px-4 py-3 bg-white border-b border-[#E7E5E4] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#047857] flex-shrink-0" />
          <span className="text-xs font-black text-[#111827] truncate">
            {hoveredDistrictInfo
              ? `${hoveredDistrictInfo.name} · ${hoveredDistrictInfo.bnName}`
              : `${activeDivision.name} Division · ${activeDivision.bnName}`}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] flex-shrink-0 tabular-nums">
            {activeDivision.districtCount} Districts
          </span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold text-[#57534E] uppercase tracking-wider flex-shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
          Dhaka HQ
        </span>
      </div>

      {/* Accurate Atlas Canvas */}
      <div className="relative bg-[#F5F5F4] px-2 sm:px-4 pt-3 pb-2">
        <svg
          viewBox={BD_MAP_VIEWBOX}
          className="w-full h-auto max-h-[470px] mx-auto block"
          role="img"
          aria-label="Accurate interactive map of Bangladesh showing all 8 divisions and 64 districts connected to Dhaka headquarters"
        >
          <defs>
            <filter id="bdLandShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#111827" floodOpacity="0.1" />
            </filter>
          </defs>

          {/* Subtle cartographic lat/lng graticule */}
          <g stroke="#D6D3D1" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.65">
            <line x1="0" y1="115" x2="460" y2="115" />
            <line x1="0" y1="225" x2="460" y2="225" />
            <line x1="0" y1="335" x2="460" y2="335" />
            <line x1="0" y1="445" x2="460" y2="445" />
            <line x1="115" y1="0" x2="115" y2="540" />
            <line x1="230" y1="0" x2="230" y2="540" />
            <line x1="345" y1="0" x2="345" y2="540" />
          </g>

          {/* Subtle Geographic Context Labels */}
          <text x="150" y="486" textAnchor="middle" fontSize="9.5" fontWeight="700" fontStyle="italic" letterSpacing="0.22em" fill="#78716C" opacity="0.72">
            BAY OF BENGAL
          </text>
          <text x="58" y="255" fontSize="8" fontWeight="700" letterSpacing="0.14em" fill="#A8A29E">
            INDIA
          </text>
          <text x="366" y="135" fontSize="8" fontWeight="700" letterSpacing="0.14em" fill="#A8A29E">
            INDIA
          </text>
          <text x="392" y="426" fontSize="7.5" fontWeight="700" letterSpacing="0.1em" fill="#A8A29E">
            MYANMAR
          </text>

          {/* Minimal Compass Rose (top-right) */}
          <g transform="translate(414, 48)" opacity="0.55">
            <circle cx="0" cy="0" r="14" fill="none" stroke="#A8A29E" strokeWidth="0.9" />
            <line x1="0" y1="-11" x2="0" y2="11" stroke="#78716C" strokeWidth="0.9" />
            <line x1="-11" y1="0" x2="11" y2="0" stroke="#78716C" strokeWidth="0.9" />
            <polygon points="0,-11 -3,-2 3,-2" fill="#047857" />
            <text x="0" y="-17" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#57534E">
              N
            </text>
          </g>

          {/* Real 8-Division Polygons */}
          <g filter="url(#bdLandShadow)">
            {BD_DIVISION_SHAPES.map((shape) => {
              const isSelected = shape.slug === selectedSlug;
              const isHovered = shape.slug === hoverSlug;
              const div = DIVISION_MAP[shape.slug];
              const fill = isSelected
                ? '#047857'
                : isHovered
                  ? '#D1FAE5'
                  : '#FFFFFF';
              const stroke = isSelected
                ? '#064E3B'
                : isHovered
                  ? '#059669'
                  : '#CBD5E1';

              return (
                <path
                  key={shape.slug}
                  d={shape.d}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isSelected || isHovered ? 1.5 : 1}
                  strokeLinejoin="round"
                  fillRule="evenodd"
                  className="cursor-pointer transition-colors duration-200 focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`${div?.name || shape.slug} Division (${div?.districtCount || 0} districts)`}
                  onMouseEnter={() => setHoverSlug(shape.slug)}
                  onMouseLeave={() => {
                    setHoverSlug(null);
                    setHoverDistrict(null);
                  }}
                  onClick={() => onSelectDivision(shape.slug)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDivision(shape.slug);
                    }
                  }}
                />
              );
            })}
          </g>

          {/* Animated Connection Arc from Active Division to Mirpur-10 HQ */}
          {BD_DIVISION_SHAPES.filter((s) => s.slug !== 'dhaka').map((shape) => {
            const isHighlighted = shape.slug === activeSlug;
            const mx = (shape.cx + BD_HQ_POINT.x) / 2;
            const my = (shape.cy + BD_HQ_POINT.y) / 2 - 22;
            const arc = `M ${shape.cx} ${shape.cy} Q ${mx} ${my} ${BD_HQ_POINT.x} ${BD_HQ_POINT.y}`;
            return (
              <path
                key={`arc-${shape.slug}`}
                d={arc}
                fill="none"
                stroke={isHighlighted ? '#F59E0B' : '#047857'}
                strokeOpacity={isHighlighted ? 0.95 : 0.22}
                strokeWidth={isHighlighted ? 2.2 : 1}
                strokeLinecap="round"
                className={isHighlighted ? 'hairline-flow pointer-events-none' : 'pointer-events-none'}
              />
            );
          })}

          {/* All 64 Real District Dots */}
          <g className="pointer-events-auto">
            {BD_DISTRICT_POINTS.map((pt) => {
              const inActive = pt.divisionSlug === activeSlug;
              const isSelectedDiv = pt.divisionSlug === selectedSlug;
              const isHoveredDist = pt.slug === hoverDistrict;
              const isDhakaCity = pt.slug === 'dhaka';
              if (isDhakaCity) return null; // Rendered as HQ beacon below

              return (
                <circle
                  key={pt.slug}
                  cx={pt.x}
                  cy={pt.y}
                  r={isHoveredDist ? 4.4 : inActive ? 2.8 : 1.7}
                  fill={
                    isHoveredDist
                      ? '#F59E0B'
                      : isSelectedDiv
                        ? '#FBBF24'
                        : inActive
                          ? '#047857'
                          : '#94A3B8'
                  }
                  stroke={isSelectedDiv ? '#064E3B' : '#FFFFFF'}
                  strokeWidth={inActive ? 0.8 : 0.4}
                  opacity={inActive ? 1 : 0.65}
                  className="cursor-pointer transition-all duration-150"
                  onMouseEnter={() => {
                    setHoverSlug(pt.divisionSlug);
                    setHoverDistrict(pt.slug);
                  }}
                  onMouseLeave={() => setHoverDistrict(null)}
                  onClick={() => onSelectDivision(pt.divisionSlug)}
                >
                  <title>
                    {DISTRICT_NAME_MAP[pt.slug]?.name} ({DISTRICT_NAME_MAP[pt.slug]?.bnName})
                  </title>
                </circle>
              );
            })}
          </g>

          {/* Mirpur-10 Dhaka HQ Beacon */}
          <g className="pointer-events-none">
            <circle
              cx={BD_HQ_POINT.x}
              cy={BD_HQ_POINT.y}
              r={13}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.4"
              className="hairline-node"
            />
            <circle
              cx={BD_HQ_POINT.x}
              cy={BD_HQ_POINT.y}
              r={6}
              fill="#F59E0B"
              stroke="#111827"
              strokeWidth="1.8"
            />
            <circle cx={BD_HQ_POINT.x} cy={BD_HQ_POINT.y} r={2} fill="#111827" />
          </g>

          {/* Crisp Division Labels */}
          <g className="pointer-events-none">
            {BD_DIVISION_SHAPES.map((shape) => {
              const div = DIVISION_MAP[shape.slug];
              if (!div) return null;
              const isSelected = shape.slug === selectedSlug;
              const isHovered = shape.slug === hoverSlug;
              const lx = shape.cx + shape.labelOffset.dx;
              const ly = shape.cy + shape.labelOffset.dy;

              // Subtle pill backing for effortless legibility across boundaries
              const textLen = div.name.length * 5.9 + 12;
              return (
                <g key={`lbl-${shape.slug}`}>
                  <rect
                    x={lx - textLen / 2}
                    y={ly - 9}
                    width={textLen}
                    height={14}
                    rx={7}
                    fill={
                      isSelected
                        ? '#111827'
                        : isHovered
                          ? '#047857'
                          : 'rgba(255,255,255,0.9)'
                    }
                    stroke={
                      isSelected || isHovered
                        ? 'transparent'
                        : 'rgba(17,24,39,0.12)'
                    }
                    strokeWidth="0.7"
                  />
                  <text
                    x={lx}
                    y={ly + 1}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fill={isSelected || isHovered ? '#FFFFFF' : '#111827'}
                  >
                    {div.name}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Compact Scale / Key inside bottom-left */}
          {activeShape && (
            <g transform="translate(18, 502)" opacity="0.85">
              <circle cx="5" cy="5" r="3" fill="#F59E0B" stroke="#111827" strokeWidth="0.8" />
              <text x="13" y="8" fontSize="8" fontWeight="700" fill="#57534E">
                Mirpur-10 HQ · All 64 District Hubs Plotted
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Bottom Meta Strip */}
      <div className="px-4 py-2.5 bg-[#FAFAF9] border-t border-[#E7E5E4] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-bold text-[#047857] uppercase tracking-wider">
          8 Divisions · 64 Districts · Exact GIS Map
        </span>
        <span className="font-semibold text-[#57534E]">
          Click any division or district dot
        </span>
      </div>
    </div>
  );
}
