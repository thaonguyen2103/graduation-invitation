'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import '@/app/invitation.css';

export interface GuestData {
  id?: string;
  name: string;
  message: string;
  isKnown?: boolean;
}

export interface HostInfo {
  name?: string;
  title?: string;
  eventTitle?: string;
  date?: string;
  time?: string;
  targetDate?: string;
  location?: string;
  mapUrl?: string;
  parking?: string;
  parkingShort?: string;
  phone?: string;
  signOff?: string;
  footerText?: string;
  defaultGuestName?: string;
  defaultMessage?: string;
  photo?: string;
}

export interface InvitationProps {
  guest: GuestData;
  hostInfo: HostInfo;
  allGuests?: Array<{ id: string; name: string; message: string }>;
}

/* ================= SVG ICONS & ILLUSTRATIONS ================= */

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

// Cute Black Cat Top Right (Lying on lace rim)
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

// Cute Black Cat Bottom Left (Scratching with big round eyes & claws)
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

/* ================= CUỐN LỊCH (MINI CALENDAR DECEMBER 2026) ================= */
const MiniCalendar = ({ hostInfo }: { hostInfo: HostInfo }) => {
  const daysHeader = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  // Dec 2026: 1st is Tuesday
  const calendarRows = [
    ['', '1', '2', '3', '4', '5', '6'],
    ['7', '8', '9', '10', '11', '12', '13'],
    ['14', '15', '16', '17', '18', '19', '20'],
    ['21', '22', '23', '24', '25', '26', '27'],
    ['28', '29', '30', '31', '', '', ''],
  ];

  return (
    <div className="cuon-lich-box">
      {/* Big time & date highlight */}
      <div className="lich-spiral-header">
        <span className="lich-binder-ring" />
        <span className="lich-binder-ring" />
        <span className="lich-binder-ring" />
        <span className="lich-binder-ring" />
        <span className="lich-binder-ring" />
        <span className="lich-binder-ring" />
      </div>
      <div className="lich-event-footnote">
        <div className="lich-time-big">{hostInfo.time}</div>
        <div className="lich-date-big">Chủ Nhật, 06/12/2026</div>
      </div>
      <div className="lich-grid-header">
        {daysHeader.map((d, i) => (
          <span key={i} className={`lich-day-th ${d === 'CN' ? 'is-sunday' : ''}`}>
            {d}
          </span>
        ))}
      </div>
      <div className="lich-grid-body">
        {calendarRows.map((row, rIdx) => (
          <div key={rIdx} className="lich-week-row">
            {row.map((day, cIdx) => {
              const isEventDay = day === '6';
              return (
                <div
                  key={cIdx}
                  className={`lich-day-cell ${isEventDay ? 'is-event-day' : ''} ${!day ? 'is-empty' : ''}`}
                >
                  {isEventDay && <span className="lich-event-marker">🎓</span>}
                  <span className="lich-day-num">{day}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>

    </div>
  );
};

/* ================= ĐỊA ĐIỂM & BÃI ĐỖ XE COMPONENT ================= */
const VenueAndParking = ({ hostInfo }: { hostInfo: HostInfo }) => {
  return (
    <div className="venue-parking-box">
      {/* Location */}
      <div className="info-section-item">
        <div className="info-item-header">
          <span className="info-label">ĐỊA ĐIỂM TỔ CHỨC</span>
        </div>
        <div className="info-item-main">
          {hostInfo.location || 'CS1 Trường ĐH Khoa học Tự nhiên, 100 Nguyễn Văn Cừ, Quận 5, TP.HCM'}
        </div>
        <a
          href={hostInfo.mapUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="info-map-btn"
        >
          <span>Mở Google Maps chỉ đường ↗</span>
        </a>
      </div>

      {/* Parking */}
      <div className="info-section-item">
        <div className="info-item-header">
          <span className="info-icon">🅿️</span>
          <span className="info-label">BÃI ĐỖ XE (XE MÁY & Ô TÔ)</span>
        </div>
        <div className="info-item-sub">
          {hostInfo.parking || 'Bãi xe máy ngay cổng chính 100 Nguyễn Văn Cừ (đi thẳng vào bên tay phải). Xe ô tô có bãi đỗ trong khuôn viên trường hoặc TTTM Nowzone đối diện.'}
        </div>
      </div>

      {/* Hotline & Dresscode */}
      <div className="info-row-split">
        <div className="info-split-col">
          <span className="info-mini-badge">📞 Phone number</span>
          <a href={`tel:${hostInfo.phone || '0868793665'}`} className="info-phone-link">
            {hostInfo.phone || '0868793665'}
          </a>
        </div>
      </div>
    </div>
  );
};

/* ================= RANSOM NOTE CHARACTERS ================= */
interface RansomLetterConfig {
  char: string;
  font: string;
  bg: string;
  color: string;
  rotate: string;
  translateY: string;
}

const RANSOM_ROW1: RansomLetterConfig[] = [
  { char: 'B', font: "'Playfair Display', serif", bg: '#181512', color: '#f7efe1', rotate: '-3deg', translateY: '0%' },
  { char: 'Ơ', font: "'Cinzel', serif", bg: '#faf5eb', color: '#181512', rotate: '2.5deg', translateY: '-2%' },
  { char: '’', font: "'Old Standard TT', serif", bg: '#ecd8bc', color: '#181512', rotate: '-4deg', translateY: '-4%' },
  { char: 'S', font: "'Lexend', sans-serif", bg: '#181512', color: '#ffe53cff', rotate: '3deg', translateY: '2%' },
];

const RANSOM_ROW2: RansomLetterConfig[] = [
  { char: 'G', font: "'Playfair Display', serif", bg: '#faf5eb', color: '#181512', rotate: '-2.5deg', translateY: '1%' },
  { char: 'R', font: "'Cinzel', serif", bg: '#181512', color: '#f7efe1', rotate: '2deg', translateY: '-1%' },
  { char: 'A', font: "'Old Standard TT', serif", bg: '#ecd8bc', color: '#181512', rotate: '-3deg', translateY: '2%' },
  { char: 'D', font: "'Lexend', sans-serif", bg: '#2b231d', color: '#ffe53cff', rotate: '1.5deg', translateY: '-2%' },
  { char: 'U', font: "'Playfair Display', serif", bg: '#faf5eb', color: '#181512', rotate: '-2deg', translateY: '0%' },
  { char: 'A', font: "'Cinzel', serif", bg: '#181512', color: '#f7efe1', rotate: '3deg', translateY: '-1%' },
  { char: 'T', font: "'Old Standard TT', serif", bg: '#ecd8bc', color: '#181512', rotate: '-1.5deg', translateY: '2%' },
  { char: 'I', font: "'Lexend', sans-serif", bg: '#181512', color: '#ffffff', rotate: '2deg', translateY: '0%' },
  { char: 'O', font: "'Playfair Display', serif", bg: '#faf5eb', color: '#181512', rotate: '-3deg', translateY: '-2%' },
  { char: 'N', font: "'Cinzel', serif", bg: '#181512', color: '#ffe53cff', rotate: '2.5deg', translateY: '1%' },
];

export default function Invitation({ guest, hostInfo }: InvitationProps) {
  // Exactly 2 pages: 0 = Thiệp mời, 1 = Bức thư
  const [currentPage, setCurrentPage] = useState(0);

  // Tab switcher inside Page 0: 0 = Cuốn Lịch, 1 = Địa Điểm & Bãi Xe
  const [activeInfoTab, setActiveInfoTab] = useState<0 | 1>(0);

  // Always on background music
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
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

  // Drag & Swipe handling
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const pointerStartTime = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scale content to fit screen on very small devices
  const [mobileScale, setMobileScale] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScale = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      // Only apply on narrow/short mobile
      if (vw > 430 || vh > 850) {
        setMobileScale(1);
        return;
      }
      // Estimate needed height: card is ~100svh, content inside page needs ~640px
      const neededH = 640;
      const scale = Math.min(1, (vh - 20) / neededH);
      setMobileScale(scale < 0.72 ? 0.72 : scale);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    // Ignore interactive elements & tab buttons
    if ((e.target as HTMLElement).closest('button, a, input, textarea, select')) return;
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
    pointerStartTime.current = Date.now();
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    const deltaY = e.clientY - (pointerStartY.current || 0);

    // If scrolling vertically, don't drag horizontal pages
    if (Math.abs(deltaY) > Math.abs(deltaX) * 1.5 && Math.abs(deltaX) < 15) {
      return;
    }

    // Dampen drag at boundary edges (Page 0 and Page 1)
    if ((currentPage === 0 && deltaX > 0) || (currentPage === 1 && deltaX < 0)) {
      setDragOffset(deltaX * 0.25);
    } else {
      setDragOffset(deltaX);
    }
  };

  const handlePointerEnd = (e: React.PointerEvent) => {
    if (!isDragging || pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    const deltaTime = Date.now() - pointerStartTime.current;
    const velocity = Math.abs(deltaX) / Math.max(deltaTime, 1);

    // Turn between Page 0 and Page 1
    if (deltaX < -45 || (deltaX < -20 && velocity > 0.35)) {
      setCurrentPage(1);
    } else if (deltaX > 45 || (deltaX > 20 && velocity > 0.35)) {
      setCurrentPage(0);
    }

    setIsDragging(false);
    setDragOffset(0);
    pointerStartX.current = null;
    pointerStartY.current = null;
  };

  // Mouse wheel navigation with debounce
  const lastWheelTime = useRef<number>(0);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime.current < 450) return;
      const dominantDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dominantDelta) > 28) {
        lastWheelTime.current = now;
        if (dominantDelta > 0) {
          setCurrentPage(1);
        } else {
          setCurrentPage(0);
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: true });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setCurrentPage(1);
      if (e.key === 'ArrowLeft') setCurrentPage(0);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hostName = hostInfo.name || 'Bơ';
  const photoSrc = hostInfo.photo || '/img/Bo.png';

  return (
    <div className="inv-body">
      <div
        ref={containerRef}
        className="inv-card"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {/* Background Audio (Always on) */}
        <audio ref={audioRef} src="/bgm.mp3" loop preload="auto" autoPlay />

        {/* Starry Night Sky Background Twinkles */}
        <div className="star-twinkle" style={{ top: '8%', left: '8%', fontSize: '15px' }}>★</div>
        <div className="star-twinkle" style={{ top: '15%', right: '28%', fontSize: '18px', animationDelay: '-1.2s' }}>✦</div>
        <div className="star-twinkle" style={{ top: '32%', left: '4%', fontSize: '12px', animationDelay: '-0.6s' }}>★</div>
        <div className="star-twinkle" style={{ top: '65%', right: '5%', fontSize: '16px', animationDelay: '-1.8s' }}>✦</div>
        <div className="star-twinkle" style={{ bottom: '12%', left: '30%', fontSize: '14px', animationDelay: '-2.4s' }}>★</div>

        {/* Blue paper blink particles */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
          <div key={n} className={`bg-blink bg-blink-${n}`} />
        ))}

        {/* Hanging Disco Ball (no spinning beams) */}
        <div className="disco-hanger">
          <div className="disco-rope" />
          <img src="/img/discoball.png" alt="Disco Ball" className="disco-ball" />
        </div>

        {/* Desktop Side Chevron Arrows */}
        {currentPage === 1 && (
          <button
            className="nav-arrow prev"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentPage(0);
            }}
            aria-label="Trang trước"
          >
            ‹
          </button>
        )}
        {currentPage === 0 && (
          <button
            className="nav-arrow next"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentPage(1);
            }}
            aria-label="Trang sau"
          >
            ›
          </button>
        )}

        {/* Flat Plane Slider Pages (Exactly 2 pages) */}
        <div className="inv-slider">
          {/* ================= PAGE 0: THIỆP MỜI TỐT NGHIỆP ================= */}
          <div
            className="inv-page"
            style={{
              transform: `translateX(calc(${(0 - currentPage) * 100}% + ${isDragging ? dragOffset : 0}px))`,
              opacity: currentPage === 0 ? 1 : 0,
              pointerEvents: currentPage === 0 ? 'auto' : 'none',
              zIndex: currentPage === 0 ? 5 : 1,
            }}
          >
            <div className="lace-doily-container" style={mobileScale < 1 ? { transform: `scale(${mobileScale})`, transformOrigin: 'top center' } : undefined}>
              {/* Corner Cats and Stars */}
              <TopCatIllustration />
              <BottomCatIllustration />
              <GoldFoilStar className="star-tl-1" />
              <GoldFoilStar className="star-tl-2" />
              <GoldFoilStar className="star-br-1" />

              <div className="doily-lace-rim">
                <div className="doily-inner-card">
                  {/* 1. Header: You're invited to + BƠ’S GRADUATION Ransom Note */}
                  <div className="original-header-block">
                    <p className="hero-subtitle">You’re invited to</p>
                    <div className="ransom-container" aria-label="Bơ’s Graduation">
                      <div className="ransom-row r1">
                        {RANSOM_ROW1.map((item, idx) => (
                          <span
                            key={idx}
                            className="ransom-char"
                            style={{
                              fontFamily: item.font,
                              background: item.bg,
                              color: item.color,
                              transform: `rotate(${item.rotate}) translateY(${item.translateY})`,
                            }}
                          >
                            {item.char}
                          </span>
                        ))}
                      </div>

                      <div className="ransom-row r2">
                        {RANSOM_ROW2.map((item, idx) => (
                          <span
                            key={idx}
                            className="ransom-char"
                            style={{
                              fontFamily: item.font,
                              background: item.bg,
                              color: item.color,
                              transform: `rotate(${item.rotate}) translateY(${item.translateY})`,
                            }}
                          >
                            {item.char}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 2. Middle Stage: Bouncy Cutout Dancer on Left + Personalized Greeting on Right */}
                  <div className="original-mid-stage">
                    <div className="stage-cutout-wrap">
                      <div className="stage-floor-glow" />
                      <img src={photoSrc} alt={hostName} className="me-bouncy" />
                    </div>
                    <div className="original-inv-text">
                      <span>Mời </span>
                      <b>{guest.name}</b>
                      <span>đến tham dự lễ tốt nghiệp của em Bơ</span>
                    </div>
                  </div>

                  {/* 3. Event Information Section: Cuốn Lịch & Địa Điểm / Bãi Đỗ Xe (Fixed Swiping & Clear Tabs) */}
                  <div className="event-info-container">
                    <div className="info-tab-pills">
                      <button
                        className={`tab-pill-btn ${activeInfoTab === 0 ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveInfoTab(0);
                        }}
                      >
                        Thời gian
                      </button>
                      <button
                        className={`tab-pill-btn ${activeInfoTab === 1 ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveInfoTab(1);
                        }}
                      >
                        Địa Điểm & Bãi Xe
                      </button>
                    </div>

                    <div className="info-tab-display">
                      {activeInfoTab === 0 ? (
                        <MiniCalendar hostInfo={hostInfo} />
                      ) : (
                        <VenueAndParking hostInfo={hostInfo} />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Swipe Cue */}
              <div
                className="bottom-swipe-cue"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentPage(1);
                }}
              >
                <span>‹ vuốt xem thư riêng của Bơ ›</span>
              </div>
            </div>
          </div>

          {/* ================= PAGE 1: PERSONALIZED LACE LETTER ================= */}
          <div
            className="inv-page"
            style={{
              transform: `translateX(calc(${(1 - currentPage) * 100}% + ${isDragging ? dragOffset : 0}px))`,
              opacity: currentPage === 1 ? 1 : 0,
              pointerEvents: currentPage === 1 ? 'auto' : 'none',
              zIndex: currentPage === 1 ? 5 : 1,
            }}
          >
            <div className="lace-doily-container" style={mobileScale < 1 ? { transform: `scale(${mobileScale})`, transformOrigin: 'top center' } : undefined}>
              <TopCatIllustration />
              <BottomCatIllustration />
              <GoldFoilStar className="star-tl-1" />
              <GoldFoilStar className="star-br-1" />

              <div className="doily-lace-rim">
                <div className="doily-inner-card" style={{ padding: '24px 18px 20px' }}>
                  <div className="label-from" style={{ marginBottom: 6, letterSpacing: '0.15em' }}>
                    ✦ A NOTE FOR YOU ✦
                  </div>

                  <div className="letter-salutation">
                    Thân gửi <u>{guest.name}</u>,
                  </div>

                  {/* Personalized guest message */}
                  <p className="letter-personal-msg">{guest.message}</p>

                  <div className="letter-sign-row">
                    <div className="letter-sign-calligraphy">{hostInfo.signOff || 'XX Bơ'}</div>
                  </div>
                </div>
              </div>

              <div
                className="bottom-swipe-cue"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentPage(0);
                }}
              >
                <span>‹ quay lại thiệp mời ›</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Dots Navigation */}
        <div className="dots-nav">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              className={`dot-btn ${currentPage === idx ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentPage(idx as 0 | 1);
              }}
              aria-label={`Trang ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}