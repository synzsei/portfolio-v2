import type { Size } from './fit'
// An oblique projection uses the same scale across every cube in the comparison.
export function CubeImage({
  size: [length, width, depth],
  scale,
  color,
}: {
  size: Size
  scale: number
  color: string
}) {
  const w = length * scale,
    x = width * scale * 0.52,
    y = width * scale * 0.32,
    h = depth * scale
  return (
    <svg className="cube-image" viewBox="0 0 112 76" aria-hidden>
      <g
        transform={`translate(${(112 - w - x) / 2} ${(76 - h + y) / 2})`}
        fill={color}
        stroke="#442d26"
        strokeWidth="2.4"
        strokeLinejoin="round"
      >
        <path d={`M0 0h${w}v${h}H0Z`} />
        <path d={`M${w} 0l${x} -${y}v${h}l-${x} ${y}Z`} />
        <path
          fill="#241808"
          opacity=".25"
          stroke="none"
          d={`M${w} 0l${x} -${y}v${h}l-${x} ${y}Z`}
        />
        <g transform={`matrix(${w} 0 ${x} -${y} 0 0)`}>
          <rect
            width="1"
            height="1"
            rx=".07"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x=".08"
            y=".12"
            width=".84"
            height=".76"
            fill="white"
            opacity=".46"
            rx=".09"
            strokeDasharray="2 2"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1"
          />
        </g>
        <path
          d={`M0 ${h * 0.32}h${w}l${x} -${y}`}
          fill="none"
          strokeWidth="1.6"
        />
        <rect
          x={w * 0.15}
          y={h * 0.32}
          width="6"
          height="8"
          rx="2"
          fill="#fff4cf"
          strokeWidth="1.6"
        />
      </g>
    </svg>
  )
}
