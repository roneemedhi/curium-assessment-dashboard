interface RadarChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
  max?: number;
}

export default function RadarChart({ data, size = 360, max = 5 }: RadarChartProps) {
  const center = size / 2;
  const radius = size / 2 - 50;
  const angleStep = (Math.PI * 2) / data.length;
  const startAngle = -Math.PI / 2;

  const getPoint = (value: number, index: number) => {
    const angle = startAngle + angleStep * index;
    const r = (value / max) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const getAxisPoint = (index: number, fraction = 1) => {
    const angle = startAngle + angleStep * index;
    const r = radius * fraction;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const dataPoints = data.map((d, i) => getPoint(d.value, i));
  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  const rings = [0.2, 0.4, 0.6, 0.8, 1];

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="max-w-full h-auto"
    >
      {/* Grid rings */}
      {rings.map((ring) => {
        const ringPoints = data
          .map((_, i) => {
            const p = getAxisPoint(i, ring);
            return `${p.x},${p.y}`;
          })
          .join(' ');
        return (
          <polygon
            key={ring}
            points={ringPoints}
            fill="none"
            stroke="#1e3a5f"
            strokeWidth="1"
            opacity={0.4}
          />
        );
      })}

      {/* Axis lines */}
      {data.map((_, i) => {
        const p = getAxisPoint(i, 1);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={p.x}
            y2={p.y}
            stroke="#1e3a5f"
            strokeWidth="1"
            opacity={0.3}
          />
        );
      })}

      {/* Data polygon */}
      <polygon
        points={polygonPoints}
        fill="rgba(47, 174, 160, 0.2)"
        stroke="#2faea0"
        strokeWidth="2.5"
        style={{ transition: 'all 0.6s ease-out' }}
      />

      {/* Data points */}
      {dataPoints.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="5"
          fill={data[i].color}
          stroke="#ffffff"
          strokeWidth="2"
          style={{ transition: 'all 0.6s ease-out' }}
        />
      ))}

      {/* Labels */}
      {data.map((d, i) => {
        const p = getAxisPoint(i, 1.18);
        return (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-navy-100 font-display"
            style={{ fontSize: '14px', fontWeight: 600 }}
          >
            {d.label}
          </text>
        );
      })}

      {/* Value labels */}
      {data.map((d, i) => {
        const p = getPoint(d.value, i);
        return (
          <text
            key={`val-${i}`}
            x={p.x}
            y={p.y - 12}
            textAnchor="middle"
            className="fill-teal-300"
            style={{ fontSize: '11px', fontWeight: 700 }}
          >
            {d.value.toFixed(1)}
          </text>
        );
      })}
    </svg>
  );
}
