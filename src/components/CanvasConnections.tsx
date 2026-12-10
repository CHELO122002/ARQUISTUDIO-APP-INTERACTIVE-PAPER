import { FLOW_CONNECTORS } from '../data/phaseCatalog';

export function CanvasConnections() {
  return (
    <svg
      width={3400}
      height={1720}
      viewBox="0 0 3400 1720"
      fill="none"
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none"
    >
      <defs>
        <marker
          id="arrow-ink"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#18181B" />
        </marker>
        <marker
          id="arrow-navy"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0D2C54" />
        </marker>
        <marker
          id="arrow-sage"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#3D7A5D" />
        </marker>
        <marker
          id="arrow-sage-light"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#5A8F76" />
        </marker>
        <marker
          id="arrow-terracotta"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#D94E28" />
        </marker>
        <marker
          id="arrow-slate"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#334155" />
        </marker>
      </defs>

      {FLOW_CONNECTORS.map((conn) => {
        const markerId =
          conn.color === '#18181B'
            ? 'url(#arrow-ink)'
            : conn.color === '#334155'
              ? 'url(#arrow-slate)'
              : conn.color === '#0D2C54'
                ? 'url(#arrow-navy)'
                : conn.color === '#3D7A5D'
                  ? 'url(#arrow-sage)'
                  : conn.color === '#5A8F76'
                    ? 'url(#arrow-sage-light)'
                    : 'url(#arrow-terracotta)';

        return (
          <path
            key={conn.id}
            d={conn.path}
            stroke={conn.color}
            strokeWidth={conn.color === '#334155' ? 2 : 2.25}
            strokeDasharray={conn.dashed ? '6 6' : undefined}
            strokeLinecap="round"
            strokeLinejoin="round"
            markerEnd={markerId}
            opacity={conn.color === '#334155' ? 0.72 : 0.88}
          />
        );
      })}
    </svg>
  );
}
