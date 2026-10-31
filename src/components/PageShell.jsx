import { Fragment } from "react";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="/" className="brand" aria-label="SecondStep home">
          <span className="brand-mark" aria-hidden="true">2nd</span>
          <span>SecondStep</span>
        </a>
        <div className="header-right">
          <span className="workspace-label">Friendly Algebra Helper</span>
        </div>
      </div>
    </header>
  );
}

export function Intro() {
  return (
    <section className="intro" aria-labelledby="page-title">
      <div className="intro-copy">
        <span className="eyebrow-pill">Stress-free math practice</span>
        <h1 id="page-title">Mistakes are just part of learning. Let’s find your next step together.</h1>
        <p className="intro-description">
          Share your algebra problem and the steps you tried—or snap a quick photo of your notebook. We’ll gently point out which line went off track and give you a helpful nudge.
        </p>
        <div className="reassurance-pills">
          <span className="soft-pill pill-mint">🌱 Step-by-step hints</span>
          <span className="soft-pill pill-peach">📸 Notebook photo friendly</span>
          <span className="soft-pill pill-lavender">✨ No grades or pressure</span>
        </div>
      </div>

      <div className="intro-illustration" aria-hidden="true">
        <svg viewBox="0 0 360 250" className="cozy-desk-svg" role="presentation">
          <defs>
            <linearGradient id="bgBlob" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE5D9" />
              <stop offset="50%" stopColor="#E8F5E9" />
              <stop offset="100%" stopColor="#EDE7F6" />
            </linearGradient>
          </defs>
          {/* Soft pastel background shape */}
          <rect x="12" y="12" width="336" height="226" rx="28" fill="url(#bgBlob)" />
          <circle cx="65" cy="52" r="24" fill="#FFF3B0" opacity="0.85" />
          <circle cx="305" cy="195" r="32" fill="#D8F3DC" opacity="0.8" />

          {/* Cozy spiral notebook */}
          <rect x="64" y="36" width="210" height="178" rx="16" fill="#2A9D8F" opacity="0.18" />
          <rect x="58" y="30" width="210" height="178" rx="16" fill="#FFFDF9" stroke="#D4C5B9" strokeWidth="2.5" />
          {/* Spiral rings */}
          {[52, 78, 104, 130, 156, 182].map((y) => (
            <g key={y}>
              <rect x="50" y={y} width="16" height="7" rx="3.5" fill="#E76F51" />
              <circle cx="68" cy={y + 3.5} r="3" fill="#D4C5B9" />
            </g>
          ))}

          {/* Notebook header & ruled lines */}
          <line x1="82" y1="68" x2="246" y2="68" stroke="#F4A261" strokeWidth="2" opacity="0.5" />
          <text x="84" y="58" fill="#2B2D42" fontSize="13" fontWeight="700" fontFamily="Space Mono, monospace">
            2(x + 3) = 14
          </text>

          {/* Step 1 - Green happy check */}
          <rect x="80" y="78" width="170" height="32" rx="8" fill="#E8F5E9" stroke="#81C784" strokeWidth="1.5" />
          <circle cx="96" cy="94" r="9" fill="#4CAF50" />
          <path d="M92 94l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
          <text x="112" y="99" fill="#1B4332" fontSize="12" fontWeight="700" fontFamily="Space Mono, monospace">
            2x + 6 = 14
          </text>

          {/* Step 2 - Warm friendly highlight */}
          <rect x="80" y="118" width="170" height="32" rx="8" fill="#FFF3CD" stroke="#FFB74D" strokeWidth="1.5" />
          <circle cx="96" cy="134" r="9" fill="#F4A261" />
          <text x="93" y="138" fill="#fff" fontSize="11" fontWeight="700">?</text>
          <text x="112" y="139" fill="#7F4F24" fontSize="12" fontWeight="700" fontFamily="Space Mono, monospace">
            2x = 8  (Hint!)
          </text>

          {/* Step 3 - Solved */}
          <rect x="80" y="158" width="170" height="32" rx="8" fill="#EDE7F6" stroke="#B39DDB" strokeWidth="1.5" />
          <circle cx="96" cy="174" r="9" fill="#7E57C2" />
          <text x="92" y="178" fill="#fff" fontSize="10" fontWeight="700">★</text>
          <text x="112" y="179" fill="#311B92" fontSize="12" fontWeight="700" fontFamily="Space Mono, monospace">
            x = 4   You got it!
          </text>

          {/* Cute floating pencil */}
          <g transform="translate(285, 58) rotate(22)">
            <rect x="0" y="0" width="18" height="95" rx="4" fill="#F4A261" stroke="#2B2D42" strokeWidth="2" />
            <rect x="0" y="0" width="18" height="16" rx="3" fill="#FFCAD4" stroke="#2B2D42" strokeWidth="2" />
            <polygon points="0,95 9,114 18,95" fill="#FFE5D9" stroke="#2B2D42" strokeWidth="2" />
            <polygon points="6,107 9,114 12,107" fill="#2B2D42" />
          </g>

          {/* Cozy little potted plant */}
          <g transform="translate(278, 172)">
            <path d="M18 28 C8 12, 2 18, 12 4 C22 10, 20 20, 18 28" fill="#52B788" />
            <path d="M22 28 C34 12, 40 20, 30 6 C22 12, 22 20, 22 28" fill="#40916C" />
            <polygon points="8,28 32,28 28,50 12,50" fill="#E76F51" stroke="#2B2D42" strokeWidth="1.8" />
          </g>
        </svg>
      </div>
    </section>
  );
}

export function Journey({ stage, passed }) {
  const stages = [
    ["attempt", "1. Share your try"],
    ["feedback", "2. See friendly tips"],
    ["practice", "3. Try one more"]
  ];
  return (
    <nav className="journey" aria-label="Learning steps">
      <ol>
        {stages.map(([name, label], index) => (
          <Fragment key={name}>
            {index > 0 && <li className="journey-connector" aria-hidden="true" />}
            <li
              id={`stage-${name}`}
              className={`journey-stage${stage === index ? " is-current" : ""}${
                index < stage || (index === 2 && passed) ? " is-complete" : ""
              }`}
              aria-current={stage === index ? "step" : undefined}
            >
              <span className="stage-number">{index + 1}</span>
              <span>{label}</span>
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

export function LearningFooter() {
  return (
    <>
      <section className="visual-guide" aria-label="How SecondStep helps you">
        <div className="guide-card guide-mint">
          <div className="guide-pic" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="52" height="52">
              <rect x="8" y="8" width="48" height="48" rx="14" fill="#D8F3DC" />
              <path d="M22 24h20M22 32h14M22 40h18" stroke="#2D6A4F" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3>Write or Snap</h3>
            <p>Type your steps line-by-line or upload a quick photo of your paper notebook.</p>
          </div>
        </div>

        <div className="guide-card guide-peach">
          <div className="guide-pic" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="52" height="52">
              <rect x="8" y="8" width="48" height="48" rx="14" fill="#FFE5D9" />
              <circle cx="30" cy="30" r="10" fill="none" stroke="#E76F51" strokeWidth="3" />
              <path d="M38 38l8 8" stroke="#E76F51" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3>Spot the Slip</h3>
            <p>Instead of just saying “wrong,” we highlight the exact line where a sign or number slipped.</p>
          </div>
        </div>

        <div className="guide-card guide-lavender">
          <div className="guide-pic" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="52" height="52">
              <rect x="8" y="8" width="48" height="48" rx="14" fill="#EDE7F6" />
              <path d="M32 18c-6 0-10 4.5-10 10 0 3.8 2 7 5 8.5V40h10v-3.5c3-1.5 5-4.7 5-8.5 0-5.5-4-10-10-10z" fill="#7E57C2" opacity="0.25" stroke="#5E35B1" strokeWidth="2.5" />
              <path d="M28 45h8" stroke="#5E35B1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3>Learn with Gentle Hints</h3>
            <p>Unlock bite-sized hints one at a time, then try a similar problem to lock it in.</p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span className="footer-brand">🌱 SecondStep</span>
        <p>Made to make algebra calmer, clearer, and kinder on your eyes.</p>
        <span className="footer-meta">Private & session-free</span>
      </footer>
    </>
  );
}
