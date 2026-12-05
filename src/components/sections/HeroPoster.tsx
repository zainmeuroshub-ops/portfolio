/**
 * Static illustration shown instantly (server-rendered) while WebGL boots,
 * and kept as the fallback when WebGL is unavailable.
 */
export function HeroPoster({ note }: { note?: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden={!note}>
      <svg viewBox="0 0 480 440" className="h-full max-h-[560px] w-full max-w-[560px]" role="img" aria-label="Illustration of a developer at a laptop surrounded by code panels">
        <defs>
          <radialGradient id="hp-orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#2563EB" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080B1F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hp-line" x1="0" x2="1">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <circle cx="240" cy="220" r="210" fill="url(#hp-orb)" />
        <ellipse cx="240" cy="360" rx="170" ry="34" fill="none" stroke="url(#hp-line)" strokeWidth="2" opacity="0.8" />
        <ellipse cx="240" cy="360" rx="135" ry="26" fill="none" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="6 10" opacity="0.6" />
        {/* code panel left */}
        <g opacity="0.9">
          <rect x="40" y="90" width="150" height="96" rx="8" fill="#0A1030" stroke="#22D3EE" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={56} y={108 + i * 14} width={[90, 64, 110, 50, 80][i]} height="5" rx="2.5" fill={["#C084FC", "#22D3EE", "#F8FAFC", "#FBBF24", "#22D3EE"][i]} opacity="0.75" />
          ))}
        </g>
        {/* code panel right */}
        <g opacity="0.85">
          <rect x="310" y="150" width="130" height="84" rx="8" fill="#0A1030" stroke="#A78BFA" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={324} y={168 + i * 15} width={[80, 56, 92, 40][i]} height="5" rx="2.5" fill={["#F472B6", "#F8FAFC", "#22D3EE", "#FBBF24"][i]} opacity="0.75" />
          ))}
        </g>
        {/* developer silhouette */}
        <circle cx="228" cy="196" r="26" fill="#C98E62" />
        <path d="M202 188a26 26 0 0 1 52 0c-6-10-16-14-26-14s-20 4-26 14Z" fill="#14101F" />
        <path d="M188 300c0-44 18-70 40-70s40 26 40 70Z" fill="#3B2F8F" />
        {/* laptop */}
        <path d="M168 268h130l-10 50H178Z" fill="#C7CCE0" />
        <rect x="150" y="316" width="170" height="8" rx="3" fill="#A9B0CC" />
        <circle cx="233" cy="292" r="7" fill="#A78BFA" />
        {/* robot */}
        <circle cx="365" cy="98" r="22" fill="#EEF2FF" />
        <rect x="350" y="92" width="30" height="14" rx="7" fill="#070A1C" />
        <circle cx="359" cy="99" r="2.5" fill="#22D3EE" />
        <circle cx="371" cy="99" r="2.5" fill="#22D3EE" />
        <circle cx="365" cy="70" r="3" fill="#EC4899" />
        {/* symbols */}
        <text x="70" y="250" fill="#8B5CF6" fontFamily="monospace" fontSize="26" fontWeight="700">&lt;/&gt;</text>
        <text x="400" y="300" fill="#22D3EE" fontFamily="monospace" fontSize="22" fontWeight="700">{"{ }"}</text>
      </svg>
      {note && <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">{note}</p>}
    </div>
  );
}
