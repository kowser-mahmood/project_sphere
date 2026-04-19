import React, { useState } from 'react';

const AvatarWithProgress = ({ src, name, percent, completed, total, missing, onOpen }) => {
  const [hovered, setHovered] = useState(false);

  const SIZE     = 104;
  const STROKE   = 4;
  const R        = (SIZE - STROKE) / 2;
  const CIRC     = 2 * Math.PI * R;
  const DASH     = (percent / 100) * CIRC;

  const ringColor =
    percent === 100 ? "#22c55e" :
    percent >= 70   ? "#2563eb" :
    percent >= 40   ? "#f59e0b" :
                      "#ef4444";

  const statusText =
    percent === 100 ? "Profile complete!" :
    percent >= 70   ? "Almost complete"   :
    percent >= 40   ? "Halfway there"     :
                      "Just getting started";

  const statusColor =
    percent === 100 ? "text-green-600" :
    percent >= 70   ? "text-blue-600"  :
    percent >= 40   ? "text-amber-600" :
                      "text-red-500";

  return (
    <div className="relative" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <button
        onClick={onOpen}
        className="relative focus:outline-none rounded-full"
        aria-label="View full avatar"
      >
        <svg
          width={SIZE + 8}
          height={SIZE + 8}
          viewBox={`0 0 ${SIZE + 8} ${SIZE + 8}`}
          className="-rotate-90"
          style={{ display: "block" }}
        >
          <circle
            cx={(SIZE + 8) / 2}
            cy={(SIZE + 8) / 2}
            r={R}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={STROKE}
          />
          <circle
            cx={(SIZE + 8) / 2}
            cy={(SIZE + 8) / 2}
            r={R}
            fill="none"
            stroke={ringColor}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${DASH} ${CIRC}`}
            style={{ transition: "stroke-dasharray 0.7s cubic-bezier(.4,0,.2,1)" }}
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-24 h-24">
            <img
              src={src || '/profile.png'}
              alt={name}
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md transition-opacity duration-200"
              style={{ opacity: hovered ? 0.88 : 1 }}
              onError={e => { e.target.src = "/profile.png"; }}
            />
            <div className={`absolute inset-0 rounded-full bg-black/0 flex items-center justify-center transition-all duration-200 ${hovered ? "bg-black/10" : ""}`}>
              <span className={`text-white text-[11px] font-semibold drop-shadow transition-opacity duration-200 ${hovered ? "opacity-100" : "opacity-0"}`}>
                View
              </span>
            </div>
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full z-10" />
          </div>
        </div>
      </button>

      {hovered && (
        <div
          className="absolute left-full ml-3 top-1/2 -translate-y-1/2 z-30 w-64 pointer-events-none"
          style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.13))" }}
        >
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-4 pt-4 pb-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-bold text-gray-800">Profile strength</p>
                  <p className={`text-[11px] font-medium mt-0.5 ${statusColor}`}>{statusText}</p>
                </div>
                <div className="relative w-12 h-12 shrink-0">
                  <svg width="48" height="48" viewBox="0 0 48 48" className="-rotate-90">
                    <circle cx="24" cy="24" r="19" fill="none" stroke="#f3f4f6" strokeWidth="4" />
                    <circle
                      cx="24" cy="24" r="19"
                      fill="none"
                      stroke={ringColor}
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${(percent / 100) * 2 * Math.PI * 19} ${2 * Math.PI * 19}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[11px] font-bold" style={{ color: ringColor }}>{percent}%</span>
                  </div>
                </div>
              </div>

              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${percent}%`, backgroundColor: ringColor }}
                />
              </div>

              <p className="text-[11px] text-gray-400 mb-2.5">{completed} of {total} fields completed</p>

              {missing.length > 0 && (
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Still needed</p>
                  <div className="flex flex-wrap gap-1">
                    {missing.map(f => (
                      <span key={f}
                        className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600 border border-gray-200">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {percent === 100 && (
                <div className="flex items-center gap-1.5 text-[11px] text-green-600 font-semibold">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>
                  All fields complete — great work!
                </div>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default AvatarWithProgress;