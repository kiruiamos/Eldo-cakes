import { useState } from 'react';

interface CakeVisualProps {
  imageUrl: string;
  name: string;
  flavor?: string;
  className?: string;
  zoomOnHover?: boolean;
}

interface PalettePreset {
  bgFrom: string;
  bgTo: string;
  sponge: string;
  icing: string;
  drip: string;
  accent: string;
  tiers: 1 | 2 | 3 | 'cupcakes';
}

const PRESETS: Record<string, PalettePreset> = {
  'svg:birthday-sprinkle': {
    bgFrom: '#FFF0F5',
    bgTo: '#FFF7E0',
    sponge: '#F7D7A8',
    icing: '#FFFFFF',
    drip: '#E91E63',
    accent: '#FFD54F',
    tiers: 2,
  },
  'svg:custom-safari': {
    bgFrom: '#FFF5DB',
    bgTo: '#FFE4C4',
    sponge: '#D99B66',
    icing: '#FFE8B6',
    drip: '#C87A28',
    accent: '#6D4C41',
    tiers: 2,
  },
  'svg:berry-classic': {
    bgFrom: '#FFF0F5',
    bgTo: '#FCE4EC',
    sponge: '#F6C6D0',
    icing: '#FFFDFD',
    drip: '#E91E63',
    accent: '#AD1457',
    tiers: 1,
  },
  'svg:lavender-anniversary': {
    bgFrom: '#F3EEFF',
    bgTo: '#FFF8F0',
    sponge: '#EADCF8',
    icing: '#F9F5FF',
    drip: '#B388FF',
    accent: '#FFD54F',
    tiers: 2,
  },
  'svg:red-velvet': {
    bgFrom: '#FCE8EC',
    bgTo: '#FFF5F0',
    sponge: '#9E1B32',
    icing: '#FFFBF7',
    drip: '#D81B60',
    accent: '#64FFDA',
    tiers: 2,
  },
  'svg:champagne-tier': {
    bgFrom: '#FFF2F6',
    bgTo: '#FFF8E8',
    sponge: '#FBE5C8',
    icing: '#FFF9F5',
    drip: '#F48FB1',
    accent: '#FFD54F',
    tiers: 3,
  },
  'svg:chocolate-classic': {
    bgFrom: '#F5EBE6',
    bgTo: '#EDE0D4',
    sponge: '#4E342E',
    icing: '#5D4037',
    drip: '#3E2723',
    accent: '#FFD54F',
    tiers: 1,
  },
  'svg:opera-deluxe': {
    bgFrom: '#EFE6E1',
    bgTo: '#F9F1EA',
    sponge: '#3E2723',
    icing: '#6D4C41',
    drip: '#261612',
    accent: '#FFD54F',
    tiers: 2,
  },
  'svg:cupcakes-sunny': {
    bgFrom: '#FFFBE6',
    bgTo: '#FFF3D6',
    sponge: '#F5D393',
    icing: '#FFD54F',
    drip: '#FFF9C4',
    accent: '#E91E63',
    tiers: 'cupcakes',
  },
  'svg:cupcakes-deluxe': {
    bgFrom: '#FFF0F5',
    bgTo: '#F3EEFF',
    sponge: '#F7D8DF',
    icing: '#E91E63',
    drip: '#B388FF',
    accent: '#64FFDA',
    tiers: 'cupcakes',
  },
  'svg:fruit-carrot': {
    bgFrom: '#FFF3E0',
    bgTo: '#FBE9E7',
    sponge: '#D47B38',
    icing: '#FFFDF8',
    drip: '#FFCA7A',
    accent: '#2E7D32',
    tiers: 1,
  },
  'svg:berry-deluxe': {
    bgFrom: '#FBE9F0',
    bgTo: '#F3E5F5',
    sponge: '#F3D2A2',
    icing: '#FFFDFB',
    drip: '#C2185B',
    accent: '#B388FF',
    tiers: 2,
  },
  'svg:wedding-garden': {
    bgFrom: '#F1FBF7',
    bgTo: '#FFF8F0',
    sponge: '#F7E7CE',
    icing: '#FFFFFF',
    drip: '#D7CCC8',
    accent: '#64FFDA',
    tiers: 2,
  },
  'svg:wedding-grand': {
    bgFrom: '#FFF9F2',
    bgTo: '#FCEEF5',
    sponge: '#F5E1C8',
    icing: '#FFFFFF',
    drip: '#F8BBD0',
    accent: '#FFD54F',
    tiers: 3,
  },
  'svg:custom-unicorn': {
    bgFrom: '#F5EEFF',
    bgTo: '#FFEAF4',
    sponge: '#F8D4E6',
    icing: '#FFFFFF',
    drip: '#B388FF',
    accent: '#FFD54F',
    tiers: 2,
  },
  'svg:custom-galaxy': {
    bgFrom: '#EDE7F6',
    bgTo: '#E0F7FA',
    sponge: '#311B92',
    icing: '#512DA8',
    drip: '#B388FF',
    accent: '#FFD54F',
    tiers: 2,
  },
  'svg:vegan-coconut': {
    bgFrom: '#E8FFF9',
    bgTo: '#FFF8F0',
    sponge: '#F5E8D3',
    icing: '#FFFFFF',
    drip: '#64FFDA',
    accent: '#3E2723',
    tiers: 1,
  },
  'svg:vegan-matcha': {
    bgFrom: '#E6FFF7',
    bgTo: '#F1F8E9',
    sponge: '#81C784',
    icing: '#F9FFF9',
    drip: '#64FFDA',
    accent: '#3E2723',
    tiers: 2,
  },
  'svg:vegan-deluxe': {
    bgFrom: '#F4EAE6',
    bgTo: '#FCEEF5',
    sponge: '#4E342E',
    icing: '#3E2723',
    drip: '#E91E63',
    accent: '#64FFDA',
    tiers: 2,
  },
};

function PatisserieIllustration({ presetKey, name }: { presetKey: string; name: string }) {
  const preset = PRESETS[presetKey] ?? PRESETS['svg:birthday-sprinkle'];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${preset.bgFrom} 0%, ${preset.bgTo} 100%)`,
      }}
      role="img"
      aria-label={name}
    >
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full max-w-[320px] select-none"
        aria-hidden="true"
      >
        {/* Subtle decorative soft halo */}
        <circle cx="160" cy="122" r="88" fill="#FFFFFF" fillOpacity="0.6" />

        {/* Ceramic cake pedestal */}
        <ellipse cx="160" cy="196" rx="84" ry="12" fill="#EFE4DC" />
        <rect x="148" y="196" width="24" height="16" rx="4" fill="#E3D4CA" />
        <ellipse cx="160" cy="214" rx="42" ry="7" fill="#D8C5B8" />

        {preset.tiers === 'cupcakes' ? (
          <g>
            {[92, 160, 228].map((cx, idx) => (
              <g key={cx} transform={`translate(${cx}, ${idx === 1 ? 128 : 138})`}>
                <path d="M-22 20 L22 20 L17 48 L-17 48 Z" fill={preset.sponge} />
                <path d="M-24 20 Q0 6 24 20 Z" fill={preset.icing} />
                <path d="M-18 12 Q0 -4 18 12 Z" fill={idx === 1 ? preset.drip : preset.icing} />
                <circle
                  cx="0"
                  cy="-2"
                  r="6"
                  fill={idx === 1 ? preset.accent : preset.drip}
                />
              </g>
            ))}
          </g>
        ) : (
          <g>
            {/* Bottom tier */}
            <rect
              x="88"
              y="142"
              width="144"
              height="52"
              rx="10"
              fill={preset.sponge}
              stroke={preset.icing}
              strokeWidth="3"
            />
            <rect x="88" y="164" width="144" height="8" fill={preset.icing} />
            <path
              d="M88 148 Q106 164 124 148 Q142 166 160 148 Q178 164 196 148 Q214 166 232 148 L232 142 L88 142 Z"
              fill={preset.drip}
            />

            {/* Second tier */}
            {(preset.tiers === 2 || preset.tiers === 3) && (
              <g>
                <rect
                  x="110"
                  y="98"
                  width="100"
                  height="44"
                  rx="9"
                  fill={preset.icing}
                  stroke={preset.drip}
                  strokeOpacity="0.25"
                  strokeWidth="2"
                />
                <path
                  d="M110 104 Q126 118 143 104 Q160 120 177 104 Q194 118 210 104 L210 98 L110 98 Z"
                  fill={preset.drip}
                />
                <circle cx="136" cy="124" r="3" fill={preset.accent} />
                <circle cx="160" cy="126" r="3.5" fill={preset.accent} />
                <circle cx="184" cy="124" r="3" fill={preset.accent} />
              </g>
            )}

            {/* Third tier */}
            {preset.tiers === 3 && (
              <g>
                <rect
                  x="128"
                  y="62"
                  width="64"
                  height="36"
                  rx="8"
                  fill={preset.sponge}
                  stroke={preset.icing}
                  strokeWidth="2.5"
                />
                <path
                  d="M128 68 Q144 78 160 68 Q176 78 192 68 L192 62 L128 62 Z"
                  fill={preset.icing}
                />
              </g>
            )}

            {/* Crown garnish */}
            <g
              transform={`translate(160, ${
                preset.tiers === 3 ? 54 : preset.tiers === 2 ? 90 : 134
              })`}
            >
              <circle cx="-12" cy="4" r="7" fill={preset.accent} />
              <circle cx="12" cy="4" r="7" fill={preset.drip} />
              <circle cx="0" cy="-1" r="9" fill={preset.icing} stroke={preset.drip} strokeWidth="2" />
              <circle cx="0" cy="-1" r="3.5" fill={preset.accent} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

export function CakeVisual({
  imageUrl,
  name,
  className = '',
  zoomOnHover = false,
}: CakeVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imageUrl || imageUrl.startsWith('svg:') || imgFailed) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <PatisserieIllustration presetKey={imageUrl} name={name} />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#FFF0F5] ${className}`}>
      <img
        src={imageUrl}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${
          zoomOnHover
            ? 'transition-transform duration-200 ease-out group-hover:scale-[1.03]'
            : ''
        }`}
      />
    </div>
  );
}

export const ARTWORK_PRESETS = Object.keys(PRESETS).map((key) => ({
  value: key,
  label: key.replace('svg:', '').replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()),
}));
