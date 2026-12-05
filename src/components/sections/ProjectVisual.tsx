import type { Project } from "@/lib/data";

/** Hand-built, on-brand thumbnails — illustrations of each product's core idea, not fake screenshots. */
export function ProjectVisual({ project }: { project: Project }) {
  const [a, b] = project.accent;
  const id = project.id;
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={a} stopOpacity="0.35" />
          <stop offset="100%" stopColor={b} stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={`${id}-ln`} x1="0" x2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" fill="none" stroke="#ffffff" strokeOpacity="0.05" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="#0A0E26" />
      <rect width="400" height="240" fill={`url(#${id}-bg)`} />
      <rect width="400" height="240" fill={`url(#${id}-grid)`} />

      {project.visual === "jobs" && (
        <g>
          {/* window */}
          <rect x="60" y="30" width="280" height="180" rx="12" fill="#0D1233" stroke={`url(#${id}-ln)`} />
          <rect x="76" y="48" width="160" height="14" rx="7" fill="#ffffff" fillOpacity="0.08" />
          <circle cx="320" cy="55" r="9" fill={a} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(76 ${78 + i * 42})`}>
              <rect width="248" height="34" rx="8" fill="#ffffff" fillOpacity={i === 0 ? 0.1 : 0.05} stroke={i === 0 ? b : "none"} />
              <rect x="10" y="9" width="16" height="16" rx="4" fill={i === 1 ? b : a} />
              <rect x="34" y="9" width={[110, 90, 120][i]} height="6" rx="3" fill="#F8FAFC" fillOpacity="0.8" />
              <rect x="34" y="20" width={[70, 60, 50][i]} height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.35" />
              <rect x="196" y="9" width="42" height="16" rx="8" fill={i === 0 ? b : "#ffffff"} fillOpacity={i === 0 ? 0.9 : 0.1} />
            </g>
          ))}
          <g transform="translate(338 206)">
            <circle r="26" fill={b} fillOpacity="0.18" />
            <text textAnchor="middle" y="5" fontSize="14" fontWeight="700" fill="#F8FAFC" fontFamily="monospace">500+</text>
          </g>
        </g>
      )}

      {project.visual === "rides" && (
        <g>
          <path d="M0 170 C80 150 120 60 200 80 S320 160 400 60" fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="18" />
          <path d="M40 190 C110 180 130 110 200 110 S300 70 350 50" fill="none" stroke={`url(#${id}-ln)`} strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
          <g transform="translate(40 190)">
            <circle r="16" fill={a} fillOpacity="0.25" />
            <circle r="7" fill={a} />
          </g>
          <g transform="translate(350 50)">
            <path d="M0 -22c-9 0-16 7-16 16 0 12 16 26 16 26s16-14 16-26c0-9-7-16-16-16Z" fill={b} />
            <circle cy="-6" r="5" fill="#0A0E26" />
          </g>
          {/* car */}
          <g transform="translate(196 104) rotate(-12)">
            <rect x="-18" y="-9" width="36" height="18" rx="6" fill="#F8FAFC" />
            <rect x="-8" y="-7" width="14" height="14" rx="3" fill="#0A0E26" />
          </g>
          {/* booking card */}
          <g transform="translate(230 150)">
            <rect width="140" height="64" rx="10" fill="#0D1233" stroke={b} strokeOpacity="0.6" />
            <rect x="12" y="12" width="70" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.8" />
            <rect x="12" y="24" width="46" height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.35" />
            <rect x="12" y="38" width="116" height="16" rx="8" fill={`url(#${id}-ln)`} />
          </g>
        </g>
      )}

      {project.visual === "crud" && (
        <g fontFamily="monospace" fontWeight="700">
          {[
            { t: "CREATE", x: 50, y: 50, c: a },
            { t: "READ", x: 230, y: 50, c: b },
            { t: "UPDATE", x: 50, y: 140, c: b },
            { t: "DELETE", x: 230, y: 140, c: a },
          ].map((q) => (
            <g key={q.t} transform={`translate(${q.x} ${q.y})`}>
              <rect width="120" height="56" rx="10" fill="#0D1233" stroke={q.c} strokeOpacity="0.7" />
              <text x="60" y="34" textAnchor="middle" fontSize="15" fill={q.c}>{q.t}</text>
            </g>
          ))}
          <circle cx="200" cy="120" r="30" fill="#0A0E26" stroke={`url(#${id}-ln)`} strokeWidth="3" />
          <text x="200" y="127" textAnchor="middle" fontSize="18" fill="#F8FAFC">TS</text>
          <path d="M170 106 L172 102 M230 106 L228 102 M170 134 L172 138 M230 134 L228 138" stroke="#F8FAFC" strokeOpacity="0.4" />
        </g>
      )}

      {project.visual === "stocks" && (
        <g>
          {/* dashboard frame */}
          <rect x="24" y="22" width="352" height="196" rx="12" fill="#0D1233" stroke={`url(#${id}-ln)`} strokeOpacity="0.8" />
          <rect x="40" y="36" width="90" height="8" rx="4" fill="#F8FAFC" fillOpacity="0.8" />
          <rect x="40" y="50" width="54" height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.3" />
          <rect x="290" y="34" width="72" height="18" rx="9" fill="#F8FAFC" fillOpacity="0.08" />
          <text x="326" y="46" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#F8FAFC" fillOpacity="0.7">ILLUSTRATIVE</text>
          {/* candlesticks */}
          {[
            [56, 150, 120, 1], [74, 138, 112, 1], [92, 128, 140, 0], [110, 132, 104, 1], [128, 116, 96, 1], [146, 104, 124, 0],
            [164, 112, 90, 1], [182, 96, 78, 1], [200, 86, 104, 0], [218, 92, 72, 1], [236, 80, 66, 1],
          ].map(([x, o, c, up]) => (
            <g key={x}>
              <line x1={x + 4} x2={x + 4} y1={Math.min(o, c) - 8} y2={Math.max(o, c) + 8} stroke={up ? a : "#EF4444"} strokeOpacity="0.7" />
              <rect x={x} y={Math.min(o, c)} width="8" height={Math.max(4, Math.abs(o - c))} rx="1.5" fill={up ? a : "#EF4444"} />
            </g>
          ))}
          {/* moving average */}
          <path
            className="pv-draw"
            pathLength={1}
            d="M48 150 C80 140 100 132 130 120 S180 100 200 96 S236 80 250 74"
            fill="none"
            stroke={b}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* side panel: ratios */}
          <g transform="translate(268 68)">
            <rect width="94" height="136" rx="10" fill="#ffffff" fillOpacity="0.04" stroke="#ffffff" strokeOpacity="0.08" />
            {["P/E", "ROE", "D/E", "EPS"].map((k, i) => (
              <g key={k} transform={`translate(10 ${14 + i * 30})`}>
                <text y="8" fontSize="9" fontFamily="monospace" fill="#F8FAFC" fillOpacity="0.55">{k}</text>
                <rect y="14" width="74" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.08" />
                <rect className="pv-pulse" y="14" width={[52, 38, 22, 60][i]} height="5" rx="2.5" fill={i % 2 ? b : a} style={{ animationDelay: `${i * 0.4}s` }} />
              </g>
            ))}
          </g>
          {/* volume bars */}
          {Array.from({ length: 11 }).map((_, i) => (
            <rect key={i} className="pv-grow" x={56 + i * 18} y={196 - [10, 14, 8, 18, 12, 16, 9, 20, 14, 11, 17][i]} width="8" height={[10, 14, 8, 18, 12, 16, 9, 20, 14, 11, 17][i]} rx="1.5" fill="#F8FAFC" fillOpacity="0.15" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </g>
      )}

      {project.visual === "laptops" && (
        <g>
          {/* store header */}
          <rect x="20" y="18" width="360" height="26" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
          <rect x="32" y="27" width="46" height="8" rx="4" fill={a} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={110 + i * 42} y="28" width="30" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.3" />
          ))}
          <circle cx="350" cy="31" r="7" fill="#F8FAFC" fillOpacity="0.15" />
          <circle cx="355" cy="26" r="4" fill={b} />
          {/* filter rail */}
          <g transform="translate(20 56)">
            <rect width="78" height="164" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
            {["RAM", "GPU", "CPU", "SSD"].map((t, i) => (
              <g key={t} transform={`translate(10 ${14 + i * 36})`}>
                <text y="7" fontSize="8" fontFamily="monospace" fill="#F8FAFC" fillOpacity="0.55">{t}</text>
                <rect y="13" width="10" height="10" rx="2.5" fill={i % 2 ? "none" : a} stroke={a} />
                <rect x="16" y="15" width="40" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.2" />
              </g>
            ))}
          </g>
          {/* product cards */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${110 + i * 92} 56)`}>
              <rect width="84" height="164" rx="8" fill="#0D1233" stroke={i === 1 ? b : "#ffffff"} strokeOpacity={i === 1 ? 0.8 : 0.08} />
              <g className="pv-float" style={{ animationDelay: `${i * 0.6}s` }}>
                {/* laptop silhouette */}
                <rect x="16" y="20" width="52" height="34" rx="3" fill="#F8FAFC" fillOpacity="0.12" stroke="#F8FAFC" strokeOpacity="0.5" />
                <rect x="20" y="24" width="44" height="26" rx="1.5" fill={i === 1 ? b : a} fillOpacity="0.35" />
                <path d="M8 58h68l-6 6H14z" fill="#F8FAFC" fillOpacity="0.45" />
              </g>
              <rect x="10" y="80" width="56" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.8" />
              <rect x="10" y="92" width="40" height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.3" />
              <rect x="10" y="102" width="48" height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.3" />
              <rect x="10" y="138" width="64" height="16" rx="8" fill={i === 1 ? `url(#${id}-ln)` : "#ffffff"} fillOpacity={i === 1 ? 1 : 0.1} />
            </g>
          ))}
          {/* compare badge */}
          <g transform="translate(300 34)">
            <rect x="-34" y="-10" width="68" height="20" rx="10" fill={b} className="pv-pulse" />
            <text textAnchor="middle" y="4" fontSize="9" fontWeight="700" fontFamily="monospace" fill="#0A0E26">COMPARE</text>
          </g>
        </g>
      )}

      {project.visual === "editor" && (
        <g>
          {/* toolbar */}
          <rect x="20" y="18" width="360" height="24" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={32 + i * 22} y="25" width="12" height="10" rx="3" fill={i === 2 ? a : "#F8FAFC"} fillOpacity={i === 2 ? 1 : 0.25} />
          ))}
          <rect x="300" y="24" width="66" height="12" rx="6" fill={`url(#${id}-ln)`} />
          {/* side panels */}
          <rect x="20" y="52" width="58" height="168" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="30" y={64 + i * 30} width="38" height="22" rx="5" fill="#F8FAFC" fillOpacity={i === 1 ? 0.2 : 0.07} />
          ))}
          <rect x="322" y="52" width="58" height="168" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(330 ${64 + i * 22})`}>
              <rect width="8" height="8" rx="2" fill={[a, b, "#F59E0B", "#22D3EE"][i]} />
              <rect x="12" y="1" width="28" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.3" />
            </g>
          ))}
          {/* canvas */}
          <rect x="90" y="52" width="220" height="168" rx="6" fill="#F8FAFC" fillOpacity="0.94" />
          <circle cx="150" cy="110" r="30" fill={a} fillOpacity="0.85" />
          <rect x="176" y="120" width="100" height="62" rx="10" fill={b} fillOpacity="0.85" />
          <rect x="110" y="190" width="120" height="8" rx="4" fill="#0A0E26" fillOpacity="0.75" />
          <rect x="110" y="66" width="80" height="10" rx="5" fill="#0A0E26" fillOpacity="0.8" />
          {/* selection box with handles */}
          <g className="pv-float">
            <rect x="170" y="114" width="112" height="74" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 3" className="pv-dash" />
            {[[170, 114], [282, 114], [170, 188], [282, 188]].map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" fill="#fff" stroke="#2563EB" />
            ))}
          </g>
          {/* collaborator cursor */}
          <g transform="translate(236 92)">
            <g className="pv-float" style={{ animationDelay: "1.2s" }}>
              <path d="M0 0l10 26 4-11 11-4z" fill="#22D3EE" stroke="#0A0E26" strokeWidth="1" />
              <rect x="14" y="16" width="30" height="12" rx="6" fill="#22D3EE" />
            </g>
          </g>
        </g>
      )}

      {project.visual === "invoice" && (
        <g>
          {/* invoice document */}
          <g transform="translate(46 20)">
            <rect width="170" height="200" rx="10" fill="#F8FAFC" fillOpacity="0.95" />
            <rect x="16" y="16" width="60" height="10" rx="3" fill="#0A0E26" fillOpacity="0.85" />
            <rect x="110" y="16" width="44" height="18" rx="9" fill={a} fillOpacity="0.15" />
            <text x="132" y="28" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="monospace" fill={a}>DRAFT</text>
            <rect x="16" y="34" width="44" height="5" rx="2.5" fill="#0A0E26" fillOpacity="0.3" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(16 ${58 + i * 20})`}>
                <rect width="80" height="5" rx="2.5" fill="#0A0E26" fillOpacity="0.35" />
                <rect x="112" width="26" height="5" rx="2.5" fill="#0A0E26" fillOpacity="0.5" />
                <line y1="12" x2="138" y2="12" stroke="#0A0E26" strokeOpacity="0.07" />
              </g>
            ))}
            <rect x="16" y="166" width="138" height="20" rx="6" fill={`url(#${id}-ln)`} />
            <rect x="24" y="173" width="40" height="6" rx="3" fill="#fff" fillOpacity="0.9" />
            <rect x="116" y="173" width="30" height="6" rx="3" fill="#fff" />
          </g>
          {/* preview chart */}
          <g transform="translate(234 26)">
            <rect width="132" height="96" rx="10" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.1" />
            {[34, 50, 42, 62, 56, 70].map((h, i) => (
              <rect key={i} className="pv-grow" x={14 + i * 19} y={84 - h} width="11" height={h} rx="2.5" fill={i === 5 ? b : a} fillOpacity={i === 5 ? 1 : 0.6} style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </g>
          {/* generated files */}
          {[
            { t: "PDF", c: "#EF4444", y: 138 },
            { t: "XLSX", c: "#22C55E", y: 178 },
          ].map((f, i) => (
            <g key={f.t} transform={`translate(234 ${f.y})`}>
              <g className="pv-float" style={{ animationDelay: `${i * 0.8}s` }}>
              <rect width="132" height="32" rx="8" fill="#0D1233" stroke={f.c} strokeOpacity="0.6" />
              <rect x="8" y="7" width="30" height="18" rx="4" fill={f.c} />
              <text x="23" y="19" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="monospace" fill="#fff">{f.t}</text>
              <rect x="46" y="10" width="52" height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.7" />
              <rect x="46" y="19" width="34" height="4" rx="2" fill="#F8FAFC" fillOpacity="0.3" />
              <path d="M114 11v9m-4-4 4 4 4-4" stroke="#F8FAFC" strokeOpacity="0.7" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </g>
            </g>
          ))}
        </g>
      )}

      {project.visual === "tabs" && (
        <g>
          {/* browser window */}
          <rect x="22" y="22" width="356" height="196" rx="12" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.1" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${36 + i * 62} 46 l6 -14 h46 l6 14 z`} fill="#F8FAFC" fillOpacity={i === 0 ? 0.18 : 0.07} />
          ))}
          <rect x="22" y="46" width="356" height="1" fill="#ffffff" fillOpacity="0.1" />
          {/* page body */}
          <rect x="40" y="62" width="150" height="10" rx="5" fill="#F8FAFC" fillOpacity="0.2" />
          <rect x="40" y="82" width="190" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.1" />
          <rect x="40" y="94" width="170" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.1" />
          <rect x="40" y="114" width="196" height="90" rx="8" fill="#F8FAFC" fillOpacity="0.05" />
          {/* side panel */}
          <rect x="252" y="47" width="126" height="171" fill={a} fillOpacity="0.08" />
          <rect x="252" y="47" width="1" height="171" fill={a} fillOpacity="0.6" />
          <text x="264" y="66" fontSize="9" fontWeight="700" fontFamily="monospace" fill="#F8FAFC" fillOpacity="0.8">OPEN TABS</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(262 ${76 + i * 27})`}>
              <rect width="106" height="21" rx="6" fill={i === 1 ? a : "#F8FAFC"} fillOpacity={i === 1 ? 0.35 : 0.06} stroke={i === 1 ? a : "none"} className={i === 1 ? "pv-pulse" : undefined} />
              <circle cx="11" cy="10.5" r="4.5" fill={[b, "#F8FAFC", "#F59E0B", "#22C55E", "#EC4899"][i]} fillOpacity="0.9" />
              <rect x="21" y="8" width={[60, 72, 50, 66, 44][i]} height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.6" />
            </g>
          ))}
        </g>
      )}

      {project.visual === "tabinfo" && (
        <g>
          {/* toolbar with extension icon */}
          <rect x="22" y="22" width="356" height="30" rx="10" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.1" />
          <rect x="36" y="31" width="230" height="12" rx="6" fill="#F8FAFC" fillOpacity="0.08" />
          <circle cx="352" cy="37" r="9" fill={a} className="pv-pulse" />
          <path d="M348 37h8M352 33v8" stroke="#0A0E26" strokeWidth="1.8" strokeLinecap="round" />
          {/* popup */}
          <g transform="translate(176 62)">
            <g className="pv-float">
            <path d="M168 0l8 -8 8 8" fill="#0D1233" stroke={a} strokeOpacity="0.7" />
            <rect width="196" height="150" rx="12" fill="#0D1233" stroke={a} strokeOpacity="0.7" />
            <text x="16" y="24" fontSize="9" fontWeight="700" fontFamily="monospace" fill={a}>CURRENT TAB</text>
            <text x="16" y="46" fontSize="8" fontFamily="monospace" fill="#F8FAFC" fillOpacity="0.5">TITLE</text>
            <rect x="16" y="52" width="150" height="7" rx="3.5" fill="#F8FAFC" fillOpacity="0.8" />
            <text x="16" y="78" fontSize="8" fontFamily="monospace" fill="#F8FAFC" fillOpacity="0.5">URL</text>
            <rect x="16" y="84" width="164" height="18" rx="6" fill="#F8FAFC" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.1" />
            <text x="24" y="96" fontSize="8" fontFamily="monospace" fill={b}>https://example.com/…</text>
            <rect x="122" y="88" width="1" height="10" fill={b} className="pv-blink" />
            <rect x="16" y="114" width="80" height="22" rx="11" fill={`url(#${id}-ln)`} />
            <text x="56" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="monospace" fill="#0A0E26">COPY URL</text>
            <g transform="translate(116 118)">
              <path d="M7 0l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V3z" fill="#22C55E" fillOpacity="0.25" stroke="#22C55E" />
              <text x="20" y="11" fontSize="8" fontFamily="monospace" fill="#22C55E">local</text>
            </g>
            </g>
          </g>
          {/* background page */}
          <rect x="36" y="70" width="120" height="10" rx="5" fill="#F8FAFC" fillOpacity="0.15" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x="36" y={92 + i * 18} width={[124, 100, 116, 90, 120, 70][i]} height="6" rx="3" fill="#F8FAFC" fillOpacity="0.07" />
          ))}
        </g>
      )}

      {project.visual === "cms" && (
        <g>
          {/* blueprint frame — concept */}
          <rect x="22" y="22" width="356" height="196" rx="12" fill="none" stroke={a} strokeOpacity="0.7" strokeDasharray="6 5" className="pv-dash" />
          <rect x="34" y="34" width="70" height="172" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(44 ${50 + i * 26})`}>
              <rect width="10" height="10" rx="3" fill={i === 0 ? a : "#F8FAFC"} fillOpacity={i === 0 ? 1 : 0.25} />
              <rect x="16" y="2" width="32" height="6" rx="3" fill="#F8FAFC" fillOpacity={i === 0 ? 0.8 : 0.3} />
            </g>
          ))}
          {/* stat tiles */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${116 + i * 86} 34)`}>
              <rect width="78" height="44" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
              <rect x="10" y="10" width="30" height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.35" />
              <rect x="10" y="22" width="44" height="10" rx="3" fill={i === 1 ? b : a} fillOpacity="0.8" />
            </g>
          ))}
          {/* content table */}
          <g transform="translate(116 88)">
            <rect width="250" height="118" rx="8" fill="#0D1233" stroke="#ffffff" strokeOpacity="0.08" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(12 ${14 + i * 26})`}>
                <rect width="110" height="6" rx="3" fill="#F8FAFC" fillOpacity={i === 0 ? 0.5 : 0.25} />
                <rect x="140" y="-3" width="40" height="12" rx="6" fill={i % 2 ? b : a} fillOpacity={i === 0 ? 0 : 0.3} />
                <rect x="196" width="30" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.2" />
              </g>
            ))}
          </g>
          <g transform="translate(318 206)">
            <rect x="-46" y="-11" width="92" height="22" rx="11" fill="#0A0E26" stroke={a} />
            <text textAnchor="middle" y="4" fontSize="9" fontWeight="700" fontFamily="monospace" fill={a}>CONCEPT</text>
          </g>
        </g>
      )}
    </svg>
  );
}
