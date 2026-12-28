import { useId } from 'react';

interface CampauraLogoProps {
  /** Pixel size of the Aura Ring mark (square). */
  size?: number;
  /** Show the "Campaura" wordmark beneath the mark. */
  withWordmark?: boolean;
  /** Adjust wordmark color for light/dark surfaces. */
  darkMode?: boolean;
  className?: string;
  /** Accessible label; defaults to "Campaura". */
  title?: string;
}

/**
 * Campaura Aura Ring — three layered concentric aura discs in a soft pastel
 * diagonal gradient with crisp white ring edges and a centered four-point star.
 */
export function CampauraLogo({
  size = 96,
  withWordmark = false,
  darkMode = false,
  className = '',
  title = 'Campaura',
}: CampauraLogoProps) {
  const reactId = useId().replace(/:/g, '');
  const gradientId = `campaura-aura-${reactId}`;
  const wordmarkColor = darkMode ? '#E8ECF2' : '#3A4556';
  const viewBoxHeight = withWordmark ? 140 : 100;
  const markCy = withWordmark ? 48 : 50;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 100 ${viewBoxHeight}`}
      width={size}
      height={withWordmark ? size * (viewBoxHeight / 100) : size}
      fill="none"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6A8CE" />
          <stop offset="20%" stopColor="#C9A8EC" />
          <stop offset="45%" stopColor="#7BA8F2" />
          <stop offset="70%" stopColor="#5CCFE3" />
          <stop offset="100%" stopColor="#5BD9B8" />
        </linearGradient>
      </defs>

      <g transform={`translate(50 ${markCy})`}>
        {/* Outer stacked aura disc */}
        <circle r="42" fill={`url(#${gradientId})`} fillOpacity="0.5" />
        <circle r="42" fill="none" stroke="#FFFFFF" strokeWidth="2.25" />

        {/* Middle stacked aura disc */}
        <circle r="30.5" fill={`url(#${gradientId})`} fillOpacity="0.72" />
        <circle r="30.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" />

        {/* Inner aura disc */}
        <circle r="19.5" fill={`url(#${gradientId})`} />
        <circle r="19.5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />

        {/* Four-point star */}
        <path
          d="M0 -7.8
             C1.05 -2.85 2.85 -1.05 7.8 0
             C2.85 1.05 1.05 2.85 0 7.8
             C-1.05 2.85 -2.85 1.05 -7.8 0
             C-2.85 -1.05 -1.05 -2.85 0 -7.8Z"
          fill="#FFFFFF"
        />
      </g>

      {withWordmark ? (
        <text
          x="50"
          y="128"
          textAnchor="middle"
          fontFamily="ui-rounded, 'Nunito Sans', 'Avenir Next', 'Segoe UI', system-ui, sans-serif"
          fontSize="16"
          fontWeight="600"
          letterSpacing="0.04em"
          fill={wordmarkColor}
        >
          Campaura
        </text>
      ) : null}
    </svg>
  );
}
