'use client';
/**
 * Simple chord diagram renderer.
 * props: { name, strings: [6 numbers], fingers?: [6 numbers], capo?: boolean }
 * strings: fret positions per string (6th to 1st). 0=open, -1=muted, N=fret number
 */
export default function ChordDiagram({ name, strings, fingers }) {
  const gridRows = 5; // show first 4 frets
  const hasBarre = false; // minimal version
  const width = 140;
  const height = 180;
  const padding = 16;
  const nutHeight = 8;
  const stringCount = 6;
  const fretCount = 4;
  const stringGap = (width - padding * 2) / (stringCount - 1);
  const fretGap = (height - padding * 2 - nutHeight) / fretCount;

  return (
    <div className="inline-flex flex-col items-center">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Nut */}
        <rect
          x={padding - 2}
          y={padding}
          width={width - padding * 2 + 4}
          height={nutHeight}
          fill="currentColor"
          opacity="0.8"
        />
        {/* Frets */}
        {[...Array(gridRows + 1)].map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={padding}
            x2={width - padding}
            y1={padding + nutHeight + i * fretGap}
            y2={padding + nutHeight + i * fretGap}
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        ))}
        {/* Strings */}
        {[...Array(stringCount)].map((_, i) => (
          <line
            key={`string-${i}`}
            x1={padding + i * stringGap}
            x2={padding + i * stringGap}
            y1={padding}
            y2={height - padding}
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
        ))}
        {/* Markers */}
        {strings.map((fret, i) => {
          const x = padding + i * stringGap;
          if (fret === -1) {
            // muted X above nut
            const y = padding - 6;
            const s = 6;
            return (
              <g key={`mute-${i}`} stroke="currentColor" strokeWidth="1.5">
                <line x1={x - s / 2} y1={y - s / 2} x2={x + s / 2} y2={y + s / 2} />
                <line x1={x - s / 2} y1={y + s / 2} x2={x + s / 2} y2={y - s / 2} />
              </g>
            );
          }
          if (fret === 0) {
            // open circle above nut
            const y = padding - 6;
            return <circle key={`open-${i}`} cx={x} cy={y} r="4" stroke="currentColor" fill="none" strokeWidth="1.5" />;
          }
          // finger dot on fret
          const y = padding + nutHeight + (fret - 0.5) * fretGap;
          return <circle key={`fret-${i}`} cx={x} cy={y} r="6" fill="currentColor" opacity="0.9" />;
        })}
      </svg>
      <span className="mt-1 text-sm font-medium">{name}</span>
    </div>
  );
}

