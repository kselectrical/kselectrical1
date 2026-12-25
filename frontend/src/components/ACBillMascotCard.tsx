import React from 'react';
import { Link } from 'react-router-dom';

export const ACBillMascotCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex justify-center my-4 ${className}`}>
      <style>{`
        @keyframes ksHeadBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-2.5px) rotate(-1.5deg); }
        }
        @keyframes ksEyeBlink {
          0%, 44%, 48%, 100% { transform: scaleY(1); }
          46% { transform: scaleY(0.08); }
        }
        @keyframes ksCalcFloat {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          50% { transform: translateY(-3.5px) rotate(-1deg); }
        }
        @keyframes ksHandTap {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
          40% { transform: translate(3px, -4px) rotate(-6deg); }
          60% { transform: translate(1px, 1px) rotate(2deg); }
        }
        @keyframes ksBoltPulse {
          0%, 100% { opacity: 0.75; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.12); }
        }
        @keyframes ksBreezeFlow {
          0% { stroke-dashoffset: 36; opacity: 0.25; }
          50% { opacity: 0.9; }
          100% { stroke-dashoffset: 0; opacity: 0.25; }
        }
        @keyframes ksSparkle {
          0%, 100% { opacity: 0.25; transform: scale(0.75); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        .ks-head { transform-origin: 66px 76px; animation: ksHeadBob 2.8s ease-in-out infinite; }
        .ks-eyes { transform-origin: 66px 66px; animation: ksEyeBlink 3.8s ease-in-out infinite; }
        .ks-calc { transform-origin: 132px 88px; animation: ksCalcFloat 2.6s ease-in-out infinite; }
        .ks-hand { transform-origin: 96px 110px; animation: ksHandTap 1.8s ease-in-out infinite; }
        .ks-bolt { transform-origin: 145px 66px; animation: ksBoltPulse 1.6s ease-in-out infinite; }
        .ks-breeze { stroke-dasharray: 18 18; animation: ksBreezeFlow 2.2s linear infinite; }
        .ks-spark-1 { transform-origin: 164px 36px; animation: ksSparkle 2s ease-in-out infinite; }
        .ks-spark-2 { transform-origin: 24px 44px; animation: ksSparkle 2.4s ease-in-out 0.8s infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ks-head, .ks-eyes, .ks-calc, .ks-hand, .ks-bolt, .ks-breeze, .ks-spark-1, .ks-spark-2 {
            animation: none !important;
          }
        }
      `}</style>

      <Link
        to="/ac-bill-calculator"
        aria-label="Calculate Your AC Bill"
        className="group relative inline-flex flex-col items-center rounded-3xl bg-gradient-to-b from-sky-50 via-white to-blue-50 border border-sky-200/90 px-4 pt-2.5 pb-3 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-[230px] sm:w-[250px] focus:outline-none focus:ring-2 focus:ring-sky-500"
      >
        <svg
          viewBox="0 0 190 148"
          width="190"
          height="148"
          className="w-[178px] sm:w-[192px] h-auto overflow-visible select-none"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ksBgGlow" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ksHelmetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="55%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
            <radialGradient id="ksSkinGrad" cx="42%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#fdba8c" />
              <stop offset="70%" stopColor="#f1a373" />
              <stop offset="100%" stopColor="#d9824f" />
            </radialGradient>
            <linearGradient id="ksUniformGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
            <linearGradient id="ksCalcBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="ksScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <filter id="ksSoftShadow" x="-15%" y="-15%" width="130%" height="135%">
              <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#0f172a" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* Soft sky halo */}
          <circle cx="95" cy="76" r="68" fill="url(#ksBgGlow)" />

          {/* Animated cool AC breeze waves */}
          <path
            d="M 14 78 Q 26 70 38 78 T 62 78"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="ks-breeze"
          />
          <path
            d="M 18 92 Q 30 85 42 92"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2"
            strokeLinecap="round"
            className="ks-breeze"
          />

          {/* Sparkles */}
          <path
            d="M164 28 L166.2 33.8 L172 36 L166.2 38.2 L164 44 L161.8 38.2 L156 36 L161.8 33.8 Z"
            fill="#f59e0b"
            className="ks-spark-1"
          />
          <path
            d="M24 38 L25.6 42.4 L30 44 L25.6 45.6 L24 50 L22.4 45.6 L18 44 L22.4 42.4 Z"
            fill="#0284c7"
            className="ks-spark-2"
          />

          {/* Technician Body / Uniform */}
          <g filter="url(#ksSoftShadow)">
            <path
              d="M 32 138 C 32 108 44 96 66 96 C 88 96 100 108 100 138 Z"
              fill="url(#ksUniformGrad)"
            />
            {/* White undershirt & collar */}
            <path d="M 56 97 L 66 112 L 76 97 Z" fill="#f8fafc" />
            <path d="M 52 96 L 60 110 L 66 104 Z" fill="#1d4ed8" />
            <path d="M 80 96 L 72 110 L 66 104 Z" fill="#1d4ed8" />
            {/* Pocket badge */}
            <rect x="43" y="114" width="14" height="10" rx="2.5" fill="#1e40af" stroke="#60a5fa" strokeWidth="1" />
          </g>

          {/* Animated Expressive Head */}
          <g className="ks-head" filter="url(#ksSoftShadow)">
            {/* Neck */}
            <rect x="59" y="87" width="14" height="12" rx="5" fill="#d9824f" />
            {/* Ears */}
            <circle cx="40" cy="68" r="6.5" fill="#e59362" />
            <circle cx="92" cy="68" r="6.5" fill="#e59362" />
            {/* Face */}
            <rect x="42" y="42" width="48" height="50" rx="22" fill="url(#ksSkinGrad)" />
            {/* Rosy Cheeks */}
            <ellipse cx="50" cy="74" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.32" />
            <ellipse cx="82" cy="74" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.32" />
            {/* Hair peek */}
            <path d="M 43 56 C 45 48 54 45 66 45 C 78 45 87 48 89 56" fill="#291d18" />

            {/* Eyebrows */}
            <path d="M 50 58 Q 56 54 61 57" fill="none" stroke="#291d18" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 71 57 Q 76 54 82 58" fill="none" stroke="#291d18" strokeWidth="2.4" strokeLinecap="round" />

            {/* Blinking Expressive Eyes */}
            <g className="ks-eyes">
              <ellipse cx="56" cy="66" rx="4.6" ry="5.4" fill="#ffffff" />
              <circle cx="57" cy="66.5" r="3.1" fill="#1e1b18" />
              <circle cx="58.3" cy="65" r="1.2" fill="#ffffff" />

              <ellipse cx="76" cy="66" rx="4.6" ry="5.4" fill="#ffffff" />
              <circle cx="77" cy="66.5" r="3.1" fill="#1e1b18" />
              <circle cx="78.3" cy="65" r="1.2" fill="#ffffff" />
            </g>

            {/* Cute Nose */}
            <path d="M 65 69 Q 68 73 64 75" fill="none" stroke="#c26b3e" strokeWidth="2" strokeLinecap="round" />
            {/* Friendly Mustache */}
            <path
              d="M 55 79 Q 61 75 66 78 Q 71 75 77 79 Q 71 81 66 79.5 Q 61 81 55 79 Z"
              fill="#291d18"
            />
            {/* Big Warm Smile */}
            <path d="M 57 81 Q 66 89 75 81 Z" fill="#7f1d1d" />
            <path d="M 59 81.5 Q 66 85 73 81.5 Z" fill="#ffffff" />

            {/* 3D Yellow Safety Helmet */}
            <path
              d="M 38 52 C 38 30 50 22 66 22 C 82 22 94 30 94 52 Z"
              fill="url(#ksHelmetGrad)"
            />
            {/* Helmet center ridge */}
            <path d="M 60 22 L 72 22 L 70 46 L 62 46 Z" fill="#fef08a" opacity="0.65" />
            {/* Helmet shine */}
            <path d="M 46 38 Q 52 29 59 28" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
            {/* Helmet brim */}
            <path
              d="M 33 52 Q 66 46 99 52 Q 97 57 66 55 Q 35 57 33 52 Z"
              fill="#eab308"
              stroke="#a16207"
              strokeWidth="0.8"
            />
          </g>

          {/* Big Glowing Calculator Held Prominently */}
          <g className="ks-calc" filter="url(#ksSoftShadow)">
            {/* Outer calculator body */}
            <rect x="96" y="42" width="72" height="92" rx="13" fill="url(#ksCalcBody)" stroke="#64748b" strokeWidth="1.5" />
            {/* Glowing LCD Screen */}
            <rect x="104" y="51" width="56" height="28" rx="6" fill="url(#ksScreenGrad)" stroke="#7dd3fc" strokeWidth="1" />
            {/* Rupee symbol on screen */}
            <text
              x="114"
              y="72"
              fill="#ffffff"
              fontSize="20"
              fontWeight="800"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              ₹
            </text>
            {/* Pulsing Lightning Bolt on screen */}
            <path
              d="M 145 55 L 138 66 L 144 66 L 142 75 L 151 63 L 145 63 Z"
              fill="#fde047"
              className="ks-bolt"
            />

            {/* Calculator Buttons Grid */}
            <rect x="105" y="86" width="15" height="11" rx="3" fill="#475569" />
            <rect x="124" y="86" width="15" height="11" rx="3" fill="#475569" />
            <rect x="143" y="86" width="16" height="11" rx="3" fill="#38bdf8" />

            <rect x="105" y="101" width="15" height="11" rx="3" fill="#475569" />
            <rect x="124" y="101" width="15" height="11" rx="3" fill="#475569" />
            <rect x="143" y="101" width="16" height="11" rx="3" fill="#38bdf8" />

            <rect x="105" y="116" width="34" height="11" rx="3" fill="#475569" />
            <rect x="143" y="116" width="16" height="11" rx="3" fill="#f97316" />
          </g>

          {/* Animated Hand Tapping Calculator */}
          <g className="ks-hand" filter="url(#ksSoftShadow)">
            <path
              d="M 88 118 C 94 110 102 104 111 103 C 115 103 117 107 114 110 L 106 115 C 102 121 94 126 86 124 Z"
              fill="url(#ksSkinGrad)"
              stroke="#c26b3e"
              strokeWidth="0.9"
            />
          </g>
        </svg>

        <span className="mt-1 text-sm sm:text-base font-extrabold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
          Calculate Your AC Bill
        </span>
      </Link>
    </div>
  );
};
