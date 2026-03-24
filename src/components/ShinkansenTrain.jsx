export function ShinkansenTrain({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 80"
      className={className}
      aria-label="新幹線"
    >
      <defs>
        <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="noseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>

      {/* Train body */}
      <path
        d="M20 25 L180 25 Q195 25 195 40 L195 55 Q195 65 185 65 L30 65 Q20 65 20 55 Z"
        fill="url(#bodyGradient)"
        stroke="#94a3b8"
        strokeWidth="1"
      />
      {/* Nose/Front */}
      <path
        d="M180 25 Q200 30 200 45 Q200 60 185 65 L180 65 L180 25"
        fill="url(#noseGradient)"
        stroke="#94a3b8"
        strokeWidth="1"
      />
      {/* Blue stripe */}
      <rect x="20" y="38" width="175" height="8" fill="#0ea5e9" rx="1" />
      {/* Secondary blue stripe */}
      <rect x="20" y="48" width="175" height="3" fill="#38bdf8" rx="0.5" />
      {/* Windows */}
      <rect x="35"  y="28" width="18" height="8" rx="2" fill="#0c4a6e" />
      <rect x="60"  y="28" width="18" height="8" rx="2" fill="#0c4a6e" />
      <rect x="85"  y="28" width="18" height="8" rx="2" fill="#0c4a6e" />
      <rect x="110" y="28" width="18" height="8" rx="2" fill="#0c4a6e" />
      <rect x="135" y="28" width="18" height="8" rx="2" fill="#0c4a6e" />
      <rect x="160" y="28" width="15" height="8" rx="2" fill="#0c4a6e" />
      {/* Window reflections */}
      <rect x="36"  y="29" width="6" height="3" rx="1" fill="#38bdf8" opacity="0.5" />
      <rect x="61"  y="29" width="6" height="3" rx="1" fill="#38bdf8" opacity="0.5" />
      <rect x="86"  y="29" width="6" height="3" rx="1" fill="#38bdf8" opacity="0.5" />
      <rect x="111" y="29" width="6" height="3" rx="1" fill="#38bdf8" opacity="0.5" />
      <rect x="136" y="29" width="6" height="3" rx="1" fill="#38bdf8" opacity="0.5" />
      {/* Front window */}
      <path
        d="M178 30 Q188 32 190 40 L185 42 L178 42 Z"
        fill="#0c4a6e"
        stroke="#64748b"
        strokeWidth="0.5"
      />
      {/* Headlight */}
      <ellipse cx="192" cy="50" rx="3" ry="2" fill="#fef08a" stroke="#facc15" strokeWidth="0.5" />
      {/* Wheels */}
      <ellipse cx="45"  cy="68" rx="6" ry="4" fill="#374151" />
      <ellipse cx="75"  cy="68" rx="6" ry="4" fill="#374151" />
      <ellipse cx="125" cy="68" rx="6" ry="4" fill="#374151" />
      <ellipse cx="155" cy="68" rx="6" ry="4" fill="#374151" />
      {/* Wheel highlights */}
      <ellipse cx="45"  cy="67" rx="3" ry="2" fill="#6b7280" />
      <ellipse cx="75"  cy="67" rx="3" ry="2" fill="#6b7280" />
      <ellipse cx="125" cy="67" rx="3" ry="2" fill="#6b7280" />
      <ellipse cx="155" cy="67" rx="3" ry="2" fill="#6b7280" />
      {/* Undercarriage */}
      <rect x="35" y="63" width="130" height="3" fill="#4b5563" rx="1" />
    </svg>
  )
}
