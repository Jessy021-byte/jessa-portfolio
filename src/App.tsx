// src/App.tsx
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { FormEvent, ReactNode } from 'react';
import profilePhoto from './assets/profile.jpg';
import './App.css';

type ThemeMode = 'dark' | 'light';
type SkillCategory = 'Frontend' | 'Backend' | 'Tools';

interface ExperienceItem {
  id: number;
  title: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
}

interface CebuCompany {
  id: string;
  name: string;
  location: string;
}

interface Skill {
  name: string;
  level: number;
  levelLabel: string;
  category: SkillCategory;
  icon: ReactNode;
}

const HERO_QUOTE =
  'Designing calm screens and learning something new every build.';
const HERO_DESCRIPTION =
  'A 3rd-year BSIT builder turning everyday ideas into live web pages. Scroll down for my notes, skills, and Cebu tour log.';

const NAV_SECTIONS = ['home', 'about', 'experience', 'projects', 'skills', 'contact'] as const;

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 1,
    title: 'Cebu Educ tour',
    organization: 'World of Adventures Travel and Tours',
    period: 'Nov 25 to 27, 2026',
    location: 'Cebu City and Lapu-Lapu City, Cebu',
    summary:
      'Completed the Cebu Educational Tour with studio walkthroughs, briefings, and company visits. Open Cebu Educ tour to view the 6 companies or Certifications to view your certificate.',
  },
];

const CEBU_COMPANIES: CebuCompany[] = [
  {
    id: 'mata-technologies',
    name: 'MATA TECHNOLOGIES, INC.',
    location: 'General Maxilom Ave., Cebu City',
  },
  {
    id: 'rivan-it-cebu',
    name: 'RIVAN IT CEBU',
    location: 'V Rama Ave., Cebu City',
  },
  {
    id: 'pagasa-visayas-planetarium',
    name: 'PAGASA VISAYAS PLANETARIUM',
    location: 'Mactan Airport Road, Lapu-Lapu, Cebu',
  },
  {
    id: 'cubeworks-technology',
    name: 'CUBEWORKS TECHNOLOGY CONSULTING AND SOLUTIONS, INC.',
    location: "Door 7, Ellen's Building, 0775 Jasmin Street, Cebu City",
  },
  {
    id: 'sansan-global',
    name: 'SANSAN GLOBAL DEVELOPMENT CENTER, INC.',
    location: 'Archbishop Reyes Avenue, Lahug, Cebu City',
  },
  {
    id: 'mariosoft-solutions',
    name: 'MARIOSOFT SOLUTIONS, INC.',
    location: 'S. Osmeña Street, Lapu-Lapu City',
  },
];

const COMPANY_PREFIX_BY_ID: Record<string, string> = {
  'mata-technologies': 'cbu-1',
  'rivan-it-cebu': 'cbu-2',
  'pagasa-visayas-planetarium': 'cbu-3',
  'cubeworks-technology': 'cbu-4',
  'sansan-global': 'cbu-5',
  'mariosoft-solutions': 'cbu-6',
};

const COMPANY_ASSET_MODULES = import.meta.glob<string>(
  './assets/cbu-*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const CERT_ASSET_MODULES = import.meta.glob<string>(
  './assets/cert-*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const CERTIFICATE_IMAGE: string | null = (() => {
  const entries = Object.entries(CERT_ASSET_MODULES).sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
  );
  return entries[0]?.[1] ?? null;
})();

const BUNDLED_COMPANY_PHOTOS: Record<string, string[]> = (() => {
  const grouped: Record<string, Array<{ fileName: string; url: string }>> = {};

  for (const [path, url] of Object.entries(COMPANY_ASSET_MODULES)) {
    const fileName = path.split('/').pop() ?? '';
    const baseName = fileName.replace(/\.[^.]+$/, '');

    for (const [companyId, prefix] of Object.entries(COMPANY_PREFIX_BY_ID)) {
      if (baseName === prefix || baseName.startsWith(`${prefix}-`)) {
        grouped[companyId] ??= [];
        grouped[companyId].push({ fileName, url });
      }
    }
  }

  const result: Record<string, string[]> = {};
  for (const [companyId, entries] of Object.entries(grouped)) {
    const rootPrefix = COMPANY_PREFIX_BY_ID[companyId];
    entries.sort((a, b) => {
      const aIsRoot = a.fileName.replace(/\.[^.]+$/, '') === rootPrefix;
      const bIsRoot = b.fileName.replace(/\.[^.]+$/, '') === rootPrefix;
      if (aIsRoot && !bIsRoot) return -1;
      if (!aIsRoot && bIsRoot) return 1;
      return a.fileName.localeCompare(b.fileName, undefined, {
        numeric: true,
        sensitivity: 'base',
      });
    });
    result[companyId] = entries.map((entry) => entry.url);
  }
  return result;
})();

const SkillIcon = ({ children }: { children: ReactNode }) => (
  <span className="bp-skill-logo" aria-hidden="true">
    {children}
  </span>
);

const SKILLS: Skill[] = [
  // Frontend
  {
    name: 'HTML5',
    level: 85,
    levelLabel: 'Working',
    category: 'Frontend',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3zm3.4 5.2.2 2.4h7.9l-.2 2.3H9.8l.2 2.3 2 .6 2-.6.1-1.3h2.3l-.3 3.2L12 18.2l-4-1.1-.4-4.5h5.1l-.1-1.9H7.6l-.2-2.5z" />
        </svg>
      </SkillIcon>
    ),
  },
  {
    name: 'CSS3',
    level: 80,
    levelLabel: 'Working',
    category: 'Frontend',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3zm3.5 5.2.2 2.3h6.4l-.2 2.2H8.1l.2 2.2 3.7 1 3.7-1 .4-4.6H8.3l-.2-2.1z" />
        </svg>
      </SkillIcon>
    ),
  },
  {
    name: 'React & TypeScript',
    level: 74,
    levelLabel: 'Learning',
    category: 'Frontend',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      </SkillIcon>
    ),
  },
  // Backend
  {
    name: 'Node.js',
    level: 35,
    levelLabel: 'Still Learning',
    category: 'Backend',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5zm0 2.3L5.5 8.5v7l6.5 3.7 6.5-3.7v-7L12 4.8zm-1.1 3.4h2.2v5.3c0 1.4-.8 2.3-2.2 2.3-.7 0-1.3-.2-1.7-.6l.9-1.5c.3.2.5.3.8.3.4 0 .6-.2.6-.7V8.2z" />
        </svg>
      </SkillIcon>
    ),
  },
  {
    name: 'REST APIs',
    level: 38,
    levelLabel: 'Still Learning',
    category: 'Backend',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 7h8M8 12h8M8 17h5" strokeLinecap="round" />
          <rect x="4" y="3.5" width="16" height="17" rx="3" />
        </svg>
      </SkillIcon>
    ),
  },
  {
    name: 'SQL / Databases',
    level: 32,
    levelLabel: 'Still Learning',
    category: 'Backend',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
        </svg>
      </SkillIcon>
    ),
  },
  // Tools
  {
    name: 'GitHub',
    level: 80,
    levelLabel: 'Working',
    category: 'Tools',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </SkillIcon>
    ),
  },
  {
    name: 'VS Code',
    level: 84,
    levelLabel: 'Working',
    category: 'Tools',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M16.8 2.8 8.3 10.6 4.6 7.8 3 8.6v6.8l1.6.8 3.7-2.8 8.5 7.8 4.2-2V4.8l-4.2-2zm.2 4.3v9.8l-5.7-4.9 5.7-4.9z" />
        </svg>
      </SkillIcon>
    ),
  },
  {
    name: 'Vercel',
    level: 78,
    levelLabel: 'Basic',
    category: 'Tools',
    icon: (
      <SkillIcon>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 4 21 19.5H3L12 4z" />
        </svg>
      </SkillIcon>
    ),
  },
];

const SKILL_CATEGORIES: SkillCategory[] = ['Frontend', 'Backend', 'Tools'];

const EMAIL_ADDRESS = 'jessaleepalmero275@gmail.com';
const THEME_STORAGE_KEY = 'jessa_portfolio_theme';
const TOUR_PHOTOS_STORAGE_KEY = 'jessa_cebu_tour_photos';

const GITHUB_URL = 'https://github.com/Jessy021-byte';
const INSTAGRAM_URL =
  'https://www.instagram.com/its_jessy.p?fbclid=IwY2xjawWWAO9leHRuA2FlbQIxMABwZG9mBWJyaWQRMWNmT0VuNnF1MmR1aGYwNGFzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfJHtNU4CCN5JRh8a3KlRTLeQYvGNuywX7wfHRueeOAN0R2yi8WXtWORMAMeA_aem_JOFo5cPy13UUYqrA4LjE6g';
const FACEBOOK_URL = 'https://www.facebook.com/jessalee.palmero.3';

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaderExiting, setLoaderExiting] = useState(false);

  useEffect(() => {
    document.body.classList.add('bp-loading');
    const startedAt = performance.now();
    const duration = 3200;
    let frameId = 0;
    let exitTimer = 0;
    let lastProgress = -1;

    const updateProgress = (now: number) => {
      const elapsed = now - startedAt;
      const eased = 1 - Math.pow(1 - Math.min(elapsed / duration, 1), 2);
      const nextProgress = Math.min(100, Math.floor(eased * 100));

      if (nextProgress !== lastProgress) {
        lastProgress = nextProgress;
        setLoadProgress(nextProgress);
      }

      if (elapsed < duration) {
        frameId = window.requestAnimationFrame(updateProgress);
      } else {
        setLoadProgress(100);
        setLoaderExiting(true);
        exitTimer = window.setTimeout(onComplete, 700);
      }
    };

    frameId = window.requestAnimationFrame(updateProgress);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(exitTimer);
      document.body.classList.remove('bp-loading');
    };
  }, [onComplete]);

  return (
    <div
      className={`bp-loader ${loaderExiting ? 'is-exiting' : ''}`}
      role="status"
      aria-label={`Loading portfolio ${loadProgress}%`}
    >
      <div className="bp-loader-glow" aria-hidden="true" />
      <div className="bp-loader-inner">
        <svg
          className="bp-loader-logo"
          viewBox="0 0 220 220"
          role="img"
          aria-label="J monogram loading animation"
        >
          <circle className="bp-logo-orbit bp-logo-orbit-outer" cx="110" cy="110" r="86" />
          <circle className="bp-logo-orbit bp-logo-orbit-inner" cx="110" cy="110" r="66" />
          <defs>
            <linearGradient id="bpJGradient" x1="42" y1="42" x2="158" y2="194" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="var(--bp-pink-light)" />
              <stop offset="0.52" stopColor="var(--bp-pink)" />
              <stop offset="1" stopColor="#a81752" />
            </linearGradient>
          </defs>
          <g
            className="bp-logo-draw"
            style={{
              opacity: loadProgress < 38 ? 0 : (loadProgress - 38) / 62,
              transform: `scale(${0.9 + Math.min(loadProgress, 100) * 0.001})`,
              transformOrigin: '110px 110px',
            }}
          >
            <path
              className="bp-logo-fill"
              d="M42 42H158V54H137C121 54 114 64 114 79V137C114 166 101 188 72 198C54 204 37 193 31 178C28 171 30 163 36 158C42 152 51 151 59 156C67 161 67 173 60 180C54 186 47 185 43 179C48 191 61 195 74 187C91 177 98 158 98 137V79C98 64 90 54 76 54H42V42Z"
            />
            <path
              className="bp-logo-profile"
              d="M98 66C122 76 137 91 135 112C134 127 128 140 117 149C124 132 126 112 119 94C115 82 108 73 98 66ZM123 112C144 119 156 130 158 143C148 141 141 145 136 151C142 155 149 157 157 156C150 166 140 172 129 177C120 181 111 180 103 176C112 168 119 157 123 146C127 135 126 123 123 112Z"
            />
            <path
              className="bp-logo-profile"
              d="M103 168C120 177 137 183 153 196C137 191 121 184 103 168ZM118 105C126 108 131 114 132 122C124 119 119 113 118 105ZM132 146C141 143 147 138 151 131C152 142 146 150 137 153C132 155 128 153 132 146Z"
            />
          </g>
          <g className="bp-logo-stroke">
            <path
              pathLength="100"
              d="M42 42H158M137 54C121 54 114 64 114 79V137C114 166 101 188 72 198C54 204 37 193 31 178C28 171 30 163 36 158C42 152 51 151 59 156C67 161 67 173 60 180"
              style={{ strokeDashoffset: 100 - loadProgress }}
            />
            <path
              pathLength="100"
              d="M98 66C122 76 137 91 135 112C134 127 128 140 117 149M123 112C144 119 156 130 158 143C148 141 141 145 136 151"
              style={{
                strokeDashoffset:
                  loadProgress < 45
                    ? 100
                    : 100 - Math.round(((loadProgress - 45) / 55) * 100),
              }}
            />
          </g>
        </svg>

        <div className="bp-loader-progress">
          <div className="bp-loader-counter">
            <strong>{loadProgress}%</strong>
          </div>
          <div
            className="bp-loader-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={loadProgress}
          >
            <span style={{ width: `${loadProgress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [showLoader, setShowLoader] = useState(true);
  const completeLoader = useCallback(() => setShowLoader(false), []);

  const [typedQuote, setTypedQuote] = useState('');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const [tourOpen, setTourOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [certExpanded, setCertExpanded] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [expandedPhotoIndex, setExpandedPhotoIndex] = useState<number | null>(null);

  const [companyPhotos] = useState<Record<string, string[]>>(() => {
    try {
      const saved = localStorage.getItem(TOUR_PHOTOS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string[]>) : {};
    } catch {
      return {};
    }
  });

  const mergedCompanyPhotos = useMemo(() => {
    const result: Record<string, string[]> = {};
    for (const company of CEBU_COMPANIES) {
      const bundled = BUNDLED_COMPANY_PHOTOS[company.id] ?? [];
      const saved = companyPhotos[company.id] ?? [];
      result[company.id] = Array.from(new Set([...bundled, ...saved]));
    }
    return result;
  }, [companyPhotos]);

  const navLinksRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const appRef = useRef<HTMLDivElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    if (showLoader) return;
    if (typedQuote.length >= HERO_DESCRIPTION.length) return;

    const currentCharacter = HERO_DESCRIPTION[typedQuote.length - 1];
    const typingDelay =
      currentCharacter === '.' || currentCharacter === ','
        ? 90
        : currentCharacter === ' '
          ? 24
          : 26;

    const timer = window.setTimeout(() => {
      setTypedQuote(HERO_DESCRIPTION.slice(0, typedQuote.length + 1));
    }, typingDelay);

    return () => window.clearTimeout(timer);
  }, [showLoader, typedQuote]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (text: string) => {
    setToast(text);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const syncIndicator = useCallback(() => {
    const container = navLinksRef.current;
    const activeLink = linkRefs.current[activeSection];
    if (!container || !activeLink) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();

    if (linkRect.width === 0) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    setIndicatorStyle({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator]);

  useEffect(() => {
    const handleResize = () => {
      syncIndicator();
      if (window.innerWidth > 760) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [syncIndicator]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + 150;
      setNavScrolled(window.scrollY > 24);
      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const id = NAV_SECTIONS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          setActiveSection((prev) => (prev === id ? prev : id));
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = appRef.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    let lastScrollY = window.scrollY;
    let scrollDir: 'down' | 'up' = 'down';

    const updateDirection = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY + 2) {
        scrollDir = 'down';
      } else if (currentY < lastScrollY - 2) {
        scrollDir = 'up';
      }
      lastScrollY = currentY;
    };

    window.addEventListener('scroll', updateDirection, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          el.dataset.revealDir = scrollDir;
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
          } else {
            el.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -18% 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', updateDirection);
      observer.disconnect();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      showToast('Address copied to clipboard.');
    } catch {
      showToast(EMAIL_ADDRESS);
    }
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Complete every field before sending.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        showToast(data.error || 'Email service is not configured. Try again later.');
        return;
      }

      showToast(`Sent to Gmail! Thanks, ${name.trim()}.`);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      showToast('Network error while sending message.');
    } finally {
      setSending(false);
    }
  };

  const selectedCompany =
    CEBU_COMPANIES.find((company) => company.id === selectedCompanyId) ?? null;

  const selectedPhotos = selectedCompany
    ? (mergedCompanyPhotos[selectedCompany.id] ?? [])
    : [];

  const closeCompanyModal = () => {
    setExpandedPhotoIndex(null);
    setSelectedCompanyId(null);
  };

  useEffect(() => {
    if (!selectedCompany || expandedPhotoIndex === null) return;
    if (selectedPhotos.length === 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedPhotoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setExpandedPhotoIndex((prev) =>
          prev === null ? 0 : (prev + 1) % selectedPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setExpandedPhotoIndex((prev) =>
          prev === null ? 0 : (prev - 1 + selectedPhotos.length) % selectedPhotos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCompany, expandedPhotoIndex, selectedPhotos.length]);

  useEffect(() => {
    if (!certExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certExpanded]);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className={`bp-app ${showLoader ? 'is-loading' : 'is-loaded'}`} ref={appRef}>
      {showLoader && <LoadingScreen onComplete={completeLoader} />}

      <div className="bp-grid-bg" aria-hidden="true" />
      <div className="bp-orb bp-orb-1" aria-hidden="true" />
      <div className="bp-orb bp-orb-2" aria-hidden="true" />

      <nav className={`bp-nav ${navScrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
        <div className="bp-nav-inner">
          <a className="bp-brand" href="#home" onClick={() => handleNavClick('home')}>
            <span className="bp-brand-dot" />
            JESSA.DEV
          </a>

          <div className="bp-nav-links" ref={navLinksRef}>
            <span
              className="bp-nav-indicator"
              aria-hidden="true"
              style={{
                transform: `translateX(${indicatorStyle.left}px)`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
            />
            {NAV_SECTIONS.map((id) => (
              <a
                key={id}
                ref={(el) => {
                  linkRefs.current[id] = el;
                }}
                href={`#${id}`}
                onClick={() => handleNavClick(id)}
                className={activeSection === id ? 'active' : undefined}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>

          <div className="bp-nav-actions">
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`bp-theme-switch ${theme === 'dark' ? 'is-dark' : 'is-light'}`}
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="bp-switch-thumb" aria-hidden="true" />
              <span className="bp-switch-icon bp-switch-sun" aria-hidden="true">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </span>
              <span className="bp-switch-icon bp-switch-moon" aria-hidden="true">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </span>
            </button>

            <a className="bp-nav-cta" href="#contact" onClick={() => handleNavClick('contact')}>
              Say Hello
            </a>

            <button
              type="button"
              className={`bp-menu-btn ${mobileMenuOpen ? 'is-open' : ''}`}
              aria-expanded={mobileMenuOpen}
              aria-controls="bp-mobile-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          className={`bp-mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
          id="bp-mobile-drawer"
          aria-hidden={!mobileMenuOpen}
        >
          <div className="bp-mobile-drawer-collapse">
            <div className="bp-mobile-drawer-inner">
              {NAV_SECTIONS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => handleNavClick(id)}
                  className={activeSection === id ? 'active' : undefined}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="bp-container">
        <section className="bp-hero" id="home">
          <div>
            <p className="bp-greeting">
              <span className="bp-pulse-dot" aria-hidden="true" />
              Hi, I&apos;m Jessa Lee Palmero
            </p>

            <h1 className="bp-hero-quote" aria-label={HERO_QUOTE}>
              <span className="bp-gradient-text">{HERO_QUOTE}</span>
            </h1>

            <p className="bp-hero-desc" aria-label={HERO_DESCRIPTION}>
              <span>{typedQuote}</span>
              <span
                className={`bp-typing-caret bp-description-caret ${
                  typedQuote.length >= HERO_DESCRIPTION.length ? 'is-complete' : ''
                }`}
                aria-hidden="true"
              />
            </p>

            <div className="bp-hero-actions">
              <a className="bp-btn bp-btn-primary" href="#projects">
                View My Work
              </a>
              <a className="bp-btn bp-btn-ghost" href="#contact">
                Get in Touch
              </a>
            </div>
          </div>

          <div className="bp-profile-stage">
            <div className="bp-ring-scene">
              <div className="bp-ring-glow" aria-hidden="true" />
              <div className="bp-float-badge bp-float-top">✦ Jessa</div>
              <div className="bp-float-badge bp-float-bottom">3rd Year BSIT</div>

              <div className="bp-ring-outer">
                <div className="bp-ring-spinner" aria-hidden="true" />
                <div className="bp-ring-inner">
                  <img
                    className="bp-ring-photo"
                    src={profilePhoto}
                    alt="Jessa Lee Palmero"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bp-section bp-reveal" id="about" data-reveal>
          <div className="bp-about-showcase">
            <div className="bp-about-photo-box">
              <img
                src={profilePhoto}
                alt="Jessa Lee Palmero"
                className="bp-about-showcase-photo"
              />
            </div>

            <div className="bp-about-content">
              <p className="bp-eyebrow">Get to Know Me</p>
              <h2 className="bp-about-heading">About Me</h2>

              <p className="bp-about-lead">
                I&apos;m <strong>Jessa Lee Palmero</strong>, a 3rd-year BSIT student
                and web developer who enjoys clean layouts, simple components, and
                steady progress.
              </p>

              <p className="bp-about-lead">
                Everything I build started with curiosity and a willingness to learn. I
                like asking how things work under the hood and testing them until they
                make sense.
              </p>

              <p className="bp-about-lead">
                Right now I&apos;m practicing cleaner CSS, building reusable blocks,
                and making each update a bit better than the last.
              </p>

              <div className="bp-about-meta-row">
                <div className="bp-about-meta-item">
                  <span>Year Level</span>
                  <strong>3rd Year BSIT</strong>
                </div>
                <div className="bp-about-meta-item">
                  <span>Experience</span>
                  <strong>3 Years Learning</strong>
                </div>
                <div className="bp-about-meta-item">
                  <span>Mindset</span>
                  <strong>Curious &amp; Refining</strong>
                </div>
              </div>

              <div className="bp-find-row">
                <span className="bp-find-label">Profiles:</span>

                <div className="bp-find-links">
                  <a
                    className="bp-pill-link"
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="bp-social-box" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </span>
                    GitHub
                  </a>

                  <a
                    className="bp-pill-link"
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="bp-social-box" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </span>
                    Instagram
                  </a>

                  <a
                    className="bp-pill-link"
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="bp-social-box" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z" />
                      </svg>
                    </span>
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bp-section bp-reveal" id="experience" data-reveal>
          <div className="bp-section-head">
            <div>
              <p className="bp-eyebrow">Field Notes</p>
              <h2 className="bp-section-title">Experience</h2>
            </div>
          </div>

          <div className="bp-exp-list">
            {EXPERIENCES.map((item) => (
              <article className="bp-card bp-exp-card" key={item.id}>
                <div className="bp-exp-top">
                  <div>
                    <span className="bp-tag-pink">{item.organization}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <div className="bp-exp-meta">
                    <span>{item.period}</span>
                    <span>•</span>
                    <span>{item.location}</span>
                  </div>
                </div>

                <p className="bp-exp-summary">{item.summary}</p>

                <div className="bp-folder-row">
                  <button
                    type="button"
                    className={`bp-tour-box-btn ${tourOpen ? 'is-open' : ''}`}
                    onClick={() => {
                      setTourOpen((prev) => !prev);
                      setCertOpen(false);
                    }}
                    aria-expanded={tourOpen}
                  >
                    <div>
                      <span className="bp-tour-box-title">Cebu Educ tour</span>
                      <span className="bp-tour-box-meta">
                        {CEBU_COMPANIES.length} companies visited
                      </span>
                    </div>
                    <span className="bp-mini-btn">{tourOpen ? 'Hide' : 'Open'}</span>
                  </button>

                  <button
                    type="button"
                    className={`bp-tour-box-btn ${certOpen ? 'is-open' : ''}`}
                    onClick={() => {
                      setCertOpen((prev) => !prev);
                      setTourOpen(false);
                    }}
                    aria-expanded={certOpen}
                  >
                    <div>
                      <span className="bp-tour-box-title">Certifications</span>
                      <span className="bp-tour-box-meta">
                        {CERTIFICATE_IMAGE ? '1 certificate' : 'Add cert-1.jpg'}
                      </span>
                    </div>
                    <span className="bp-mini-btn">{certOpen ? 'Hide' : 'Open'}</span>
                  </button>
                </div>

                {tourOpen && (
                  <div className="bp-company-grid bp-fade-in">
                    {CEBU_COMPANIES.map((company, index) => {
                      const photos = mergedCompanyPhotos[company.id] ?? [];
                      const coverSrc = photos[0] ?? profilePhoto;
                      return (
                        <button
                          type="button"
                          key={company.id}
                          className="bp-company-cover-card"
                          onClick={() => {
                            setExpandedPhotoIndex(null);
                            setSelectedCompanyId(company.id);
                          }}
                        >
                          <img
                            src={coverSrc}
                            alt={`${company.name} cover`}
                            className="bp-company-cover-img"
                          />
                          <div className="bp-company-cover-scrim" aria-hidden="true" />
                          <div className="bp-company-cover-badges">
                            <span className="bp-company-cover-num">0{index + 1}</span>
                            <span className="bp-company-cover-count">
                              {photos.length > 0
                                ? `${photos.length} photo${photos.length > 1 ? 's' : ''}`
                                : '0 photos'}
                            </span>
                          </div>
                          <div className="bp-company-cover-body">
                            <strong className="bp-company-cover-name">{company.name}</strong>
                            <span className="bp-company-cover-loc">{company.location}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {certOpen && (
                  <div className="bp-cert-direct-wrap bp-fade-in">
                    {CERTIFICATE_IMAGE ? (
                      <button
                        type="button"
                        className="bp-cert-direct-btn"
                        onClick={() => setCertExpanded(true)}
                        aria-label="Expand certificate"
                      >
                        <img
                          src={CERTIFICATE_IMAGE}
                          alt="Certificate"
                          className="bp-cert-direct-img"
                        />
                        <span className="bp-photo-expand-hint" aria-hidden="true">
                          click to expand
                        </span>
                      </button>
                    ) : (
                      <p className="bp-modal-empty">
                        No certificate found. Add <code>cert-1.jpg</code> in{' '}
                        <code>src/assets/</code>.
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="bp-section bp-reveal" id="projects" data-reveal>
          <div className="bp-section-head">
            <div>
              <p className="bp-eyebrow">Archive</p>
              <h2 className="bp-section-title">Projects</h2>
            </div>
          </div>

          <div className="bp-card bp-empty-state">
            <span className="bp-tag-pink">In Progress</span>
            <h3>No project yet</h3>
            <p>
              Nothing published in this shelf yet. Case studies and builds will land
              here as soon as they&apos;re ready to share.
            </p>
          </div>
        </section>

        <section className="bp-section bp-reveal" id="skills" data-reveal>
          <div className="bp-section-head">
            <div>
              <p className="bp-eyebrow">Stack &amp; Workflow</p>
              <h2 className="bp-section-title">Skills</h2>
            </div>
          </div>

          <div className="bp-skills-groups">
            {SKILL_CATEGORIES.map((category) => (
              <div className="bp-card bp-skill-group" key={category}>
                <div className="bp-skill-group-head">
                  <span className="bp-tag-pink">{category}</span>
                </div>

                <div className="bp-skills-grid">
                  {SKILLS.filter((skill) => skill.category === category).map((skill) => (
                    <div className="bp-skill-item" key={skill.name}>
                      <div className="bp-skill-head">
                        <span className="bp-skill-title">
                          {skill.icon}
                          <span>{skill.name}</span>
                        </span>
                        <span className="bp-skill-meta">
                          <small className="bp-skill-level-label">{skill.levelLabel}</small>
                          <span className="bp-skill-pct">{skill.level}%</span>
                        </span>
                      </div>
                      <div className="bp-bar">
                        <div className="bp-bar-fill" style={{ width: `${skill.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bp-section bp-reveal" id="contact" data-reveal>
          <div className="bp-section-head">
            <div>
              <p className="bp-eyebrow">Reach Out</p>
              <h2 className="bp-section-title">Contact</h2>
            </div>
          </div>

          <div className="bp-contact-grid">
            <div className="bp-card bp-contact-info">
              <h3>Open to Notes &amp; Collabs</h3>
              <p>
                Send over feedback, tour questions, or team invites. I read every
                message.
              </p>

              <div className="bp-email-box">
                <span className="bp-email-text">{EMAIL_ADDRESS}</span>
                <button type="button" className="bp-mini-btn" onClick={handleCopyEmail}>
                  Copy
                </button>
              </div>

              <div className="bp-contact-socials">
                <span className="bp-find-label">Socials</span>
                <div className="bp-find-links">
                  <a
                    className="bp-pill-link"
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="bp-social-box" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z" />
                      </svg>
                    </span>
                    Facebook
                  </a>

                  <a
                    className="bp-pill-link"
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="bp-social-box" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </span>
                    Instagram
                  </a>

                  <a
                    className="bp-pill-link"
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="bp-social-box" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </span>
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <form className="bp-card bp-form" onSubmit={handleFormSubmit}>
              <div className="bp-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="bp-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="bp-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  placeholder="Share a quick note..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="bp-btn bp-btn-primary" disabled={sending}>
                {sending ? 'Sending...' : 'Send Note'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bp-footer bp-reveal" data-reveal>
        <div className="bp-container">
          <span>Jessa Lee Palmero</span> • Vite &amp; Vercel • 2026
        </div>
      </footer>

      {certExpanded &&
        CERTIFICATE_IMAGE &&
        createPortal(
          <div
            className="bp-lightbox-backdrop bp-fade-in"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded certificate"
            onClick={() => setCertExpanded(false)}
          >
            <div className="bp-lightbox bp-modal-pop" onClick={(e) => e.stopPropagation()}>
              <div className="bp-lightbox-top">
                <span className="bp-lightbox-counter">Certificate</span>
                <button
                  type="button"
                  className="bp-mini-btn"
                  onClick={() => setCertExpanded(false)}
                >
                  Close
                </button>
              </div>
              <div className="bp-lightbox-stage">
                <img
                  src={CERTIFICATE_IMAGE}
                  alt="Certificate expanded"
                  className="bp-lightbox-img"
                />
              </div>
            </div>
          </div>,
          document.body
        )}

      {selectedCompany &&
        createPortal(
          <div
            className="bp-modal-backdrop bp-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="company-modal-title"
            onClick={closeCompanyModal}
          >
            <div className="bp-modal bp-modal-pop" onClick={(e) => e.stopPropagation()}>
              <div className="bp-modal-head">
                <div>
                  <span className="bp-tag-pink">Cebu Educ tour</span>
                  <h3 id="company-modal-title">{selectedCompany.name}</h3>
                  <p className="bp-modal-loc">{selectedCompany.location}</p>
                </div>
                <div className="bp-modal-head-actions">
                  <button
                    type="button"
                    className="bp-mini-btn"
                    onClick={closeCompanyModal}
                  >
                    Close
                  </button>
                </div>
              </div>

              <div className="bp-upload-row">
                <span className="bp-modal-photo-count">
                  {selectedPhotos.length} saved photo
                  {selectedPhotos.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="bp-modal-photos">
                {selectedPhotos.length === 0 ? (
                  <p className="bp-modal-empty">No photos saved for this company.</p>
                ) : (
                  selectedPhotos.map((src, idx) => (
                    <div className="bp-modal-photo-item" key={`${selectedCompany.id}-${idx}`}>
                      <button
                        type="button"
                        className="bp-modal-photo-btn"
                        onClick={() => setExpandedPhotoIndex(idx)}
                        aria-label={`Expand ${selectedCompany.name} photo ${idx + 1}`}
                      >
                        <img
                          src={src}
                          alt={`${selectedCompany.name} photo ${idx + 1}`}
                          className="bp-modal-photo"
                        />
                        <span className="bp-photo-expand-hint" aria-hidden="true">
                          click to expand
                        </span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {selectedCompany &&
        expandedPhotoIndex !== null &&
        selectedPhotos[expandedPhotoIndex] &&
        createPortal(
          <div
            className="bp-lightbox-backdrop bp-fade-in"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCompany.name} expanded photo`}
            onClick={() => setExpandedPhotoIndex(null)}
          >
            <div className="bp-lightbox bp-modal-pop" onClick={(e) => e.stopPropagation()}>
              <div className="bp-lightbox-top">
                <span className="bp-lightbox-counter">
                  {expandedPhotoIndex + 1} / {selectedPhotos.length}
                </span>
                <button
                  type="button"
                  className="bp-mini-btn"
                  onClick={() => setExpandedPhotoIndex(null)}
                >
                  Close
                </button>
              </div>

              <div className="bp-lightbox-stage">
                {selectedPhotos.length > 1 && (
                  <button
                    type="button"
                    className="bp-lightbox-nav"
                    onClick={() =>
                      setExpandedPhotoIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + selectedPhotos.length) % selectedPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                  >
                    ‹
                  </button>
                )}

                <img
                  src={selectedPhotos[expandedPhotoIndex]}
                  alt={`${selectedCompany.name} expanded photo ${expandedPhotoIndex + 1}`}
                  className="bp-lightbox-img"
                />

                {selectedPhotos.length > 1 && (
                  <button
                    type="button"
                    className="bp-lightbox-nav"
                    onClick={() =>
                      setExpandedPhotoIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % selectedPhotos.length
                      )
                    }
                    aria-label="Next photo"
                  >
                    ›
                  </button>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {toast && (
        <div className="bp-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;