const GLYPHS = ["文", "A", "あ", "ع", "अ", "Я"];

interface FlowRibbonProps {
  className?: string;
  orientation?: "vertical" | "horizontal";
}

/**
 * The app's signature element: a ribbon of script glyphs from different
 * writing systems flowing along a gradient path — a literal visualization
 * of "LinguaFlow". Rendered between the source and target panels.
 */
export function FlowRibbon({ className = "", orientation = "vertical" }: FlowRibbonProps) {
  const isVertical = orientation === "vertical";

  return (
    <svg
      viewBox={isVertical ? "0 0 80 320" : "0 0 320 80"}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`flow-grad-${orientation}`}
          x1="0%"
          y1="0%"
          x2={isVertical ? "0%" : "100%"}
          y2={isVertical ? "100%" : "0%"}
        >
          <stop offset="0%" stopColor="#6D5DFC" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      <path
        d={
          isVertical
            ? "M40 8 C 10 60, 70 100, 40 160 C 10 220, 70 260, 40 312"
            : "M8 40 C 60 10, 100 70, 160 40 C 220 10, 260 70, 312 40"
        }
        fill="none"
        stroke={`url(#flow-grad-${orientation})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 10"
        className="animate-flow-line opacity-70"
      />

      {GLYPHS.map((glyph, index) => {
        const t = index / (GLYPHS.length - 1);
        const x = isVertical ? 40 : 8 + t * 304;
        const y = isVertical ? 8 + t * 304 : 40;
        return (
          <text
            key={glyph}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="15"
            className="fill-flow-cyan font-display animate-float-slow"
            style={{ animationDelay: `${index * 0.6}s`, opacity: 0.55 }}
          >
            {glyph}
          </text>
        );
      })}
    </svg>
  );
}
