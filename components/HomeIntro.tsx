'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import '@/app/invitation.css';

interface GuestItem {
  id: string;
  name: string;
  message: string;
}

interface HostInfo {
  name?: string;
  title?: string;
  photo?: string;
  date?: string;
  time?: string;
  location?: string;
}

interface HomeIntroProps {
  hostInfo: HostInfo;
  allGuests: GuestItem[];
  initialError?: string;
}

// Gold 3D Faceted Star
const GoldFoilStar = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`gold-foil-star ${className || ''}`}>
    <defs>
      <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fff8d6" />
        <stop offset="35%" stopColor="#f3cf65" />
        <stop offset="70%" stopColor="#d4af37" />
        <stop offset="100%" stopColor="#8c6418" />
      </linearGradient>
      <linearGradient id="goldGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffd875" />
        <stop offset="60%" stopColor="#b88924" />
        <stop offset="100%" stopColor="#63450c" />
      </linearGradient>
    </defs>
    <g>
      <polygon points="50,5 64,36 50,50" fill="url(#goldGrad1)" />
      <polygon points="50,5 36,36 50,50" fill="url(#goldGrad2)" />
      <polygon points="98,38 65,58 50,50" fill="url(#goldGrad1)" />
      <polygon points="98,38 64,36 50,50" fill="url(#goldGrad2)" />
      <polygon points="79,92 50,68 50,50" fill="url(#goldGrad1)" />
      <polygon points="79,92 65,58 50,50" fill="url(#goldGrad2)" />
      <polygon points="21,92 35,58 50,50" fill="url(#goldGrad1)" />
      <polygon points="21,92 50,68 50,50" fill="url(#goldGrad2)" />
      <polygon points="2,38 36,36 50,50" fill="url(#goldGrad1)" />
      <polygon points="2,38 35,58 50,50" fill="url(#goldGrad2)" />
    </g>
  </svg>
);

// Cute Black Cat Top Right
const TopCatIllustration = () => (
  <svg viewBox="0 0 110 75" className="cat-top-right">
    <g fill="#12100e">
      <path d="M15,48 C15,30 35,18 68,22 C90,25 105,38 102,52 C98,66 80,68 60,65 C40,62 15,62 15,48 Z" />
      <path d="M48,56 C48,68 44,72 40,73 C37,73 36,66 38,58 Z" />
      <path d="M88,52 C95,50 102,58 98,62 C94,65 88,60 88,52 Z" />
      <circle cx="28" cy="30" r="18" />
      <polygon points="14,24 10,8 24,18" />
      <polygon points="32,20 44,8 42,24" />
      <ellipse cx="21" cy="30" rx="3.5" ry="2" fill="#ffd54f" transform="rotate(-8 21 30)" />
      <ellipse cx="33" cy="29" rx="3.5" ry="2" fill="#ffd54f" transform="rotate(8 33 29)" />
      <line x1="21" y1="29" x2="21" y2="31" stroke="#12100e" strokeWidth="1" />
      <line x1="33" y1="28" x2="33" y2="30" stroke="#12100e" strokeWidth="1" />
      <path d="M98,46 C108,44 112,32 108,24 C106,20 100,22 102,28 C104,33 100,40 94,44 Z" />
    </g>
  </svg>
);

// Cute Black Cat Bottom Left
const BottomCatIllustration = () => (
  <svg viewBox="0 0 100 110" className="cat-bottom-left">
    <g stroke="#181512" strokeWidth="2" strokeLinecap="round">
      <line x1="34" y1="36" x2="34" y2="20" />
      <line x1="40" y1="38" x2="40" y2="18" />
      <line x1="46" y1="40" x2="46" y2="22" />
      <line x1="68" y1="42" x2="68" y2="24" />
      <line x1="74" y1="40" x2="74" y2="20" />
      <line x1="80" y1="42" x2="80" y2="24" />
    </g>
    <g fill="#12100e">
      <path d="M22,70 C14,88 20,108 38,108 C58,108 85,108 92,86 C98,66 88,48 58,48 C34,48 26,56 22,70 Z" />
      <polygon points="34,54 24,30 46,44" />
      <polygon points="70,44 90,30 82,54" />
      <ellipse cx="40" cy="42" rx="9" ry="6" transform="rotate(-10 40 42)" />
      <ellipse cx="74" cy="44" rx="9" ry="6" transform="rotate(10 74 44)" />
      <path d="M24,96 C10,94 4,82 8,72 C10,68 15,70 14,75 C12,82 16,88 26,90 Z" />
    </g>
    <g>
      <circle cx="42" cy="68" r="12" fill="#ffffff" />
      <circle cx="70" cy="68" r="12" fill="#ffffff" />
      <circle cx="43" cy="68" r="7.5" fill="#12100e" />
      <circle cx="69" cy="68" r="7.5" fill="#12100e" />
      <circle cx="41" cy="65" r="2.8" fill="#ffffff" />
      <circle cx="67" cy="65" r="2.8" fill="#ffffff" />
      <circle cx="46" cy="71" r="1.4" fill="#ffffff" />
      <circle cx="72" cy="71" r="1.4" fill="#ffffff" />
    </g>
  </svg>
);

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'guest';
}

export default function HomeIntro({ hostInfo, allGuests, initialError }: HomeIntroProps) {
  const router = useRouter();
  const [inputName, setInputName] = useState('');
  const [errorMsg, setErrorMsg] = useState(initialError || '');

  // Always on background music
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    if (initialError) {
      setErrorMsg(initialError);
    }
  }, [initialError]);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;

    const startAudio = () => {
      if (audio && audio.paused) {
        audio.play().catch(() => {});
      }
    };

    startAudio();

    const handleInteraction = () => {
      startAudio();
      window.removeEventListener('pointerdown', handleInteraction);
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };

    window.addEventListener('pointerdown', handleInteraction, { once: true });
    window.addEventListener('click', handleInteraction, { once: true });
    window.addEventListener('touchstart', handleInteraction, { once: true });
    window.addEventListener('keydown', handleInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleInteraction);
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  const photoSrc = hostInfo.photo || '/img/Bo.png';
  const hostName = hostInfo.name || 'Bơ';

  const handleOpen = () => {
    const trimmed = inputName.trim();
    if (!trimmed) {
      setErrorMsg('Vui lòng nhập tên của bạn nha ♡');
      return;
    }

    // Check if input matches any guest name or ID in data.json
    const normalizedInput = trimmed.toLowerCase();
    const matched = allGuests.find(
      (g) =>
        g.name.toLowerCase() === normalizedInput ||
        g.id.toLowerCase() === normalizedInput ||
        g.name.toLowerCase().includes(normalizedInput)
    );

    if (matched) {
      router.push(`/${matched.id}`);
    } else {
      setErrorMsg(`Bơ không mời ai tên ${trimmed} cả.`);
    }
  };

  return (
    <div className="inv-body">
      <div className="inv-card" style={{ height: 'auto', minHeight: '100svh' }}>
        {/* Background Audio (Always on) */}
        <audio ref={audioRef} src="/bgm.mp3" loop preload="auto" autoPlay />

        {/* Twinkles */}
        <div className="star-twinkle" style={{ top: '8%', left: '8%', fontSize: '15px' }}>★</div>
        <div className="star-twinkle" style={{ top: '15%', right: '28%', fontSize: '18px', animationDelay: '-1.2s' }}>✦</div>
        <div className="star-twinkle" style={{ top: '65%', right: '5%', fontSize: '16px', animationDelay: '-1.8s' }}>✦</div>

        {/* Disco Ball */}
        <div className="disco-hanger">
          <div className="disco-rope" />
          <img src="/img/discoball.png" alt="Disco Ball" className="disco-ball" />
        </div>
        <div className="disco-light-cone" />

        {/* Main Introduction Container */}
        <div style={{ padding: '24px 14px 40px', width: '100%', margin: 'auto' }}>
          <div className="lace-doily-container">
            <TopCatIllustration />
            <BottomCatIllustration />
            <GoldFoilStar className="star-tl-1" />
            <GoldFoilStar className="star-br-1" />

            <div className="doily-lace-rim">
              <div className="doily-inner-card" style={{ padding: '22px 16px 18px', gap: '10px' }}>
                {/* Header */}
                <div className="original-header-block">
                  <p className="hero-subtitle">WELCOME TO</p>
                  <div className="ransom-container">
                    <div className="ransom-row r1">
                      <span className="ransom-char" style={{ fontFamily: "'Playfair Display', serif", background: '#181512', color: '#f7efe1', transform: 'rotate(-3deg)' }}>B</span>
                      <span className="ransom-char" style={{ fontFamily: "'Cinzel', serif", background: '#faf5eb', color: '#181512', transform: 'rotate(2.5deg)' }}>Ơ</span>
                      <span className="ransom-char" style={{ fontFamily: "'Old Standard TT', serif", background: '#ecd8bc', color: '#181512', transform: 'rotate(-4deg)' }}>’</span>
                      <span className="ransom-char" style={{ fontFamily: "'Lexend', sans-serif", background: '#181512', color: '#ffe53cff', transform: 'rotate(3deg)' }}>S</span>
                    </div>
                    <div className="ransom-row r2">
                      <span className="ransom-char" style={{ fontFamily: "'Playfair Display', serif", background: '#faf5eb', color: '#181512' }}>G</span>
                      <span className="ransom-char" style={{ fontFamily: "'Cinzel', serif", background: '#181512', color: '#f7efe1' }}>R</span>
                      <span className="ransom-char" style={{ fontFamily: "'Old Standard TT', serif", background: '#ecd8bc', color: '#181512' }}>A</span>
                      <span className="ransom-char" style={{ fontFamily: "'Lexend', sans-serif", background: '#2b231d', color: '#ffe53cff' }}>D</span>
                      <span className="ransom-char" style={{ fontFamily: "'Playfair Display', serif", background: '#faf5eb', color: '#181512' }}>U</span>
                      <span className="ransom-char" style={{ fontFamily: "'Cinzel', serif", background: '#181512', color: '#f7efe1' }}>A</span>
                      <span className="ransom-char" style={{ fontFamily: "'Old Standard TT', serif", background: '#ecd8bc', color: '#181512' }}>T</span>
                      <span className="ransom-char" style={{ fontFamily: "'Lexend', sans-serif", background: '#181512', color: '#ffffff' }}>I</span>
                      <span className="ransom-char" style={{ fontFamily: "'Playfair Display', serif", background: '#faf5eb', color: '#181512' }}>O</span>
                      <span className="ransom-char" style={{ fontFamily: "'Cinzel', serif", background: '#181512', color: '#ffe53cff' }}>N</span>
                    </div>
                  </div>
                </div>

                {/* Host Dancing Cutout */}
                <div className="stage-cutout-wrap home-cutout">
                  <div className="stage-floor-glow" />
                  <img src={photoSrc} alt={hostName} className="me-bouncy" />
                </div>

                {/* Intro Message */}
                <div className="home-intro-text">
                  <p style={{ margin: '0 0 6px 0', fontSize: '0.98rem', fontWeight: 600 }}>
                    Lễ tốt nghiệp của Bơ 🎓
                  </p>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: '#4a4239', lineHeight: 1.5 }}>
                    Mỗi người bạn thân yêu đều nhận được một <b>đường link và bức thư riêng biệt</b>. Xin hãy nhập tên hoặc sử dụng link mà Bơ gửi cho bạn nha ♡
                  </p>
                </div>

                {/* Error Banner if any */}
                {errorMsg && (
                  <div className="home-error-banner">
                    <span className="error-icon">😿</span>
                    <span className="error-text">{errorMsg}</span>
                  </div>
                )}

                {/* Input Search Form */}
                <div className="home-input-section">
                  <input
                    type="text"
                    className="home-name-input"
                    placeholder="Xin hãy nhập tên của bạn..."
                    value={inputName}
                    onChange={(e) => {
                      setInputName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleOpen();
                    }}
                  />
                  <button className="home-submit-btn" onClick={handleOpen}>
                    Mở thiệp của bạn ✨
                  </button>
                </div>

                {/* Quick Chips if available */}
                {allGuests && allGuests.length > 0 && (
                  <div className="home-quick-chips-wrap">
                    <span className="home-chips-hint">Hoặc chọn nhanh tên của bạn:</span>
                    <div className="home-chips-list">
                      {allGuests.map((g) => (
                        <button
                          key={g.id}
                          className="home-guest-chip"
                          onClick={() => router.push(`/${g.id}`)}
                        >
                          {g.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Note */}
                <div style={{ margin: 10, fontSize: '0.76rem', color: '#7a7065' }}>
                  Hẹn gặp bạn vào 14:00 · Ngày 06/12/2026! ✿
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
